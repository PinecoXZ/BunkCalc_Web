import type { IncomingMessage, ServerResponse } from 'node:http';

const MAX_BODY_BYTES = 14 * 1024 * 1024; // 14 MB cap for multi-page PDF/image scans
const RETRIABLE_STATUSES = new Set([400, 404, 408, 429, 500, 502, 503, 504]);

function getAllowedModels(): string[] {
  const configured = process.env.AI_MODEL?.trim();
  return Array.from(
    new Set(
      [
        ...(configured ? [configured] : []),
        'gemini-3.8-flash',
        'gemini-3.6-flash',
        'gemini-3.5-flash',
        'gemini-3.5-flash-lite',
        'gemini-3.1-pro-preview',
        'gemini-3.1-flash-lite',
        'gemini-3-pro-preview',
        'gemini-2.5-flash',
        'gemini-2.5-flash-lite',
      ].filter(Boolean)
    )
  );
}

function getApiKey(): string {
  return (
    process.env.AI_API_KEY ||
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    ''
  ).trim();
}

function setCorsHeaders(res: ServerResponse): void {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  setCorsHeaders(res);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

async function readJsonBody(
  req: IncomingMessage & { body?: unknown }
): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string' && req.body.trim()) {
    return JSON.parse(req.body) as Record<string, unknown>;
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > MAX_BODY_BYTES) {
      throw Object.assign(new Error('Scan payload exceeds 14 MB limit.'), {
        statusCode: 413,
      });
    }
    chunks.push(buf);
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) {
    throw Object.assign(new Error('Empty request body.'), { statusCode: 400 });
  }
  const parsed = JSON.parse(raw);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw Object.assign(new Error('Request body must be a JSON object.'), {
      statusCode: 400,
    });
  }
  return parsed as Record<string, unknown>;
}

function buildTargets(apiKey: string, models: string[]): Array<{
  url: string;
  headers: Record<string, string>;
  gateway: 'aiplatform' | 'generativelanguage';
  model: string;
}> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-goog-api-key': apiKey,
  };
  const targets: Array<{
    url: string;
    headers: Record<string, string>;
    gateway: 'aiplatform' | 'generativelanguage';
    model: string;
  }> = [];

  for (const model of models) {
    if (apiKey.startsWith('AQ.')) {
      targets.push({
        url: `https://aiplatform.googleapis.com/v1/publishers/google/models/${model}:generateContent`,
        headers,
        gateway: 'aiplatform',
        model,
      });
      targets.push({
        url: `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        headers,
        gateway: 'generativelanguage',
        model,
      });
    } else {
      targets.push({
        url: `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        headers,
        gateway: 'generativelanguage',
        model,
      });
    }
  }
  return targets;
}

export default async function handler(
  req: IncomingMessage & { body?: unknown },
  res: ServerResponse
): Promise<void> {
  if (req.method === 'OPTIONS') {
    setCorsHeaders(res);
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { error: { message: 'Method not allowed. Use POST.' } });
    return;
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    sendJson(res, 503, {
      error: { message: 'AI scanning service is not configured on the server.' },
    });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    const statusCode =
      typeof (err as { statusCode?: unknown })?.statusCode === 'number'
        ? ((err as { statusCode: number }).statusCode)
        : 400;
    const message =
      err instanceof Error ? err.message : 'Invalid JSON scan request.';
    sendJson(res, statusCode, { error: { message } });
    return;
  }

  if (!Array.isArray(body.contents) || body.contents.length === 0) {
    sendJson(res, 400, {
      error: { message: 'Request must include a non-empty contents array.' },
    });
    return;
  }

  const upstreamPayload: Record<string, unknown> = {
    contents: body.contents,
    ...(body.generationConfig && typeof body.generationConfig === 'object'
      ? { generationConfig: body.generationConfig }
      : {}),
  };

  const models = getAllowedModels();
  const targets = buildTargets(apiKey, models);
  const blockedGateways = new Set<string>();
  let lastStatus = 502;
  let lastJson: unknown = {
    error: { message: 'Unable to reach AI scanning upstream.' },
  };

  for (let i = 0; i < targets.length; i++) {
    const target = targets[i];
    if (blockedGateways.has(target.gateway)) continue;

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 45000);
      const upstreamRes = await fetch(target.url, {
        method: 'POST',
        headers: target.headers,
        body: JSON.stringify(upstreamPayload),
        signal: controller.signal,
      }).finally(() => clearTimeout(timer));

      lastStatus = upstreamRes.status;
      try {
        lastJson = await upstreamRes.json();
      } catch {
        lastJson = {
          error: { message: `Upstream returned HTTP ${upstreamRes.status}` },
        };
      }

      if (upstreamRes.ok) {
        sendJson(res, 200, lastJson);
        return;
      }

      const rawMsg = String(
        (lastJson as { error?: { message?: unknown } } | null)?.error?.message ??
          ''
      );
      if (upstreamRes.status === 401 || upstreamRes.status === 403) {
        if (
          upstreamRes.status === 401 ||
          /api key.*(not valid|invalid|expired)|invalid api key|api_key_invalid/i.test(
            rawMsg
          )
        ) {
          blockedGateways.add(target.gateway);
        }
        const hasFallback = targets
          .slice(i + 1)
          .some((next) => !blockedGateways.has(next.gateway));
        if (hasFallback) continue;
        break;
      }

      if (RETRIABLE_STATUSES.has(upstreamRes.status)) {
        continue;
      }
      break;
    } catch {
      if (i + 1 >= targets.length) {
        sendJson(res, 504, {
          error: { message: 'Timed out contacting AI scanning service.' },
        });
        return;
      }
    }
  }

  // Redact any accidental key echo or provider specifics from error details
  const safeErrorMsg = String(
    (lastJson as { error?: { message?: unknown } } | null)?.error?.message ??
      `AI scan upstream failed (${lastStatus}).`
  )
    .replace(/AIza[0-9A-Za-z_-]+/g, '[redacted]')
    .replace(/AQ\.[0-9A-Za-z_-]+/g, '[redacted]')
    .slice(0, 180);

  sendJson(res, lastStatus, { error: { message: safeErrorMsg } });
}
