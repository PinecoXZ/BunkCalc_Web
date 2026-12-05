import { useEffect, useState } from 'react';
import {
  APK_FALLBACK_DOWNLOAD_URL,
  APK_PROXY_DOWNLOAD_PATH,
  APP_VERSION,
  GITHUB_RELEASES_API_URL,
  GITHUB_RELEASES_URL,
} from '../constants';

export interface LatestReleaseInfo {
  version: string;
  apkUrl: string;
  releaseUrl: string;
  sizeLabel: string;
}

interface GithubAssetPayload {
  name?: unknown;
  browser_download_url?: unknown;
  size?: unknown;
}

interface GithubReleaseResponse {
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

function getDefaultDownloadHref(): string {
  if (typeof window === 'undefined') return APK_FALLBACK_DOWNLOAD_URL;
  const host = window.location.hostname.toLowerCase();
  if (host === 'localhost' || host === '127.0.0.1') {
    return APK_FALLBACK_DOWNLOAD_URL;
  }
  return APK_PROXY_DOWNLOAD_PATH;
}

function formatSizeMb(bytes: unknown): string | null {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) {
    return null;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

let cachedRelease: LatestReleaseInfo | null = null;
let inflightPromise: Promise<LatestReleaseInfo | null> | null = null;

async function fetchLatestGithubRelease(): Promise<LatestReleaseInfo | null> {
  if (cachedRelease) return cachedRelease;
  if (inflightPromise) return inflightPromise;

  inflightPromise = (async () => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(GITHUB_RELEASES_API_URL, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      }).finally(() => clearTimeout(timer));

      if (!res.ok) return null;
      const data = (await res.json()) as GithubReleaseResponse;
      if (data.draft || data.prerelease) return null;

      const rawTag = String(data.tag_name || data.name || '');
      const versionMatch = rawTag.match(/v?(\d+\.\d+(?:\.\d+)?)/i);
      const version = versionMatch ? versionMatch[1] : APP_VERSION;

      let releaseUrl = GITHUB_RELEASES_URL;
      if (isTrustedGithubUrl(data.html_url)) {
        releaseUrl = data.html_url;
      }

      let apkUrl = releaseUrl;
      let sizeLabel = '8.3 MB';

      if (Array.isArray(data.assets)) {
        const apkAsset = (data.assets as GithubAssetPayload[]).find(
          (asset) =>
            typeof asset.name === 'string' &&
            asset.name.toLowerCase().endsWith('.apk') &&
            isTrustedGithubUrl(asset.browser_download_url)
        );
        if (apkAsset && isTrustedGithubUrl(apkAsset.browser_download_url)) {
          apkUrl = apkAsset.browser_download_url;
          sizeLabel = formatSizeMb(apkAsset.size) || sizeLabel;
        }
      }

      cachedRelease = {
        version,
        apkUrl,
        releaseUrl,
        sizeLabel,
      };
      return cachedRelease;
    } catch {
      return null;
    } finally {
      inflightPromise = null;
    }
  })();

  return inflightPromise;
}

/**
 * Resolves the latest non-draft GitHub Release APK download URL and metadata
 * from PinecoXZ/BunkCalc_App, falling back cleanly to the /api/download redirect.
 */
export function useLatestRelease(): LatestReleaseInfo {
  const [release, setRelease] = useState<LatestReleaseInfo>(() =>
    cachedRelease ?? {
      version: APP_VERSION,
      apkUrl: getDefaultDownloadHref(),
      releaseUrl: GITHUB_RELEASES_URL,
      sizeLabel: '8.3 MB',
    }
  );

  useEffect(() => {
    let active = true;
    void fetchLatestGithubRelease().then((resolved) => {
      if (active && resolved) {
        setRelease(resolved);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return release;
}
