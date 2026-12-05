import type { IncomingMessage, ServerResponse } from 'node:http';

const GITHUB_LATEST_API =
  'https://api.github.com/repos/PinecoXZ/BunkCalc_App/releases/latest';
const FALLBACK_RELEASES_URL =
  'https://github.com/PinecoXZ/BunkCalc_App/releases/latest';

interface GithubAsset {
  name?: unknown;
  browser_download_url?: unknown;
  size?: unknown;
}

interface GithubReleasePayload {
  draft?: unknown;
  prerelease?: unknown;
  tag_name?: unknown;
  name?: unknown;
  html_url?: unknown;
  assets?: unknown;
}

function isTrustedGithubUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host === 'github.com' ||
      host.endsWith('.github.com') ||
      host.endsWith('.githubusercontent.com')
    );
  } catch {
    return false;
  }
}

export default async function handler(
  req: IncomingMessage & { url?: string },
  res: ServerResponse
): Promise<void> {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: { message: 'Method not allowed. Use GET.' } }));
    return;
  }

  let apkUrl = FALLBACK_RELEASES_URL;
  let releaseUrl = FALLBACK_RELEASES_URL;
  let version: string | null = null;
  let sizeBytes: number | null = null;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const ghRes = await fetch(GITHUB_LATEST_API, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'BunkCalc-Landing',
      },
      signal: controller.signal,
    }).finally(() => clearTimeout(timer));

    if (ghRes.ok) {
      const data = (await ghRes.json()) as GithubReleasePayload;
      if (!data.draft && !data.prerelease) {
        if (isTrustedGithubUrl(data.html_url)) {
          releaseUrl = data.html_url;
          apkUrl = data.html_url;
        }
        const rawTag = String(data.tag_name || data.name || '');
        const match = rawTag.match(/v?(\d+\.\d+(?:\.\d+)?)/i);
        if (match) {
          version = match[1];
        }
        if (Array.isArray(data.assets)) {
          const apkAsset = (data.assets as GithubAsset[]).find(
            (asset) =>
              typeof asset.name === 'string' &&
              asset.name.toLowerCase().endsWith('.apk') &&
              isTrustedGithubUrl(asset.browser_download_url)
          );
          if (apkAsset && isTrustedGithubUrl(apkAsset.browser_download_url)) {
            apkUrl = apkAsset.browser_download_url;
            if (typeof apkAsset.size === 'number' && apkAsset.size > 0) {
              sizeBytes = apkAsset.size;
            }
          }
        }
      }
    }
  } catch {
    // Fall back cleanly to the GitHub latest release page
  }

  const reqUrl = new URL(req.url || '/api/download', 'https://bunk-calc-web.vercel.app');
  if (reqUrl.searchParams.get('format') === 'json') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
    res.end(
      JSON.stringify({
        version,
        apkUrl,
        releaseUrl,
        sizeBytes,
      })
    );
    return;
  }

  res.statusCode = 302;
  res.setHeader('Location', apkUrl);
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
  res.end();
}
