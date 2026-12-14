import { useEffect, useState } from 'react';
import type { SoftwareProject } from '../data/projects';

interface LiveManifest {
  version?: string;
  releaseDate?: string;
  download?: {
    filename?: string;
    url?: string;
    sizeDisplay?: string;
    sha256?: string;
  };
}

const manifestCache = new Map<string, LiveManifest>();

function normalizeVersion(raw: string): string {
  const trimmed = raw.trim();
  return trimmed.startsWith('v') ? trimmed : `v${trimmed}`;
}

function applyManifest(project: SoftwareProject, manifest: LiveManifest): SoftwareProject {
  const nextVersion =
    typeof manifest.version === 'string' && manifest.version.trim()
      ? normalizeVersion(manifest.version)
      : project.version;

  const dl = manifest.download;
  const nextDownloadUrl =
    typeof dl?.url === 'string' && dl.url.startsWith('https://')
      ? dl.url
      : project.downloadUrl;
  const nextFilename =
    typeof dl?.filename === 'string' && dl.filename.trim()
      ? dl.filename.trim()
      : project.downloadFilename;
  const nextSize =
    typeof dl?.sizeDisplay === 'string' && dl.sizeDisplay.trim()
      ? dl.sizeDisplay.trim()
      : undefined;
  const nextSha =
    typeof dl?.sha256 === 'string' && /^[a-f0-9]{64}$/i.test(dl.sha256.trim())
      ? dl.sha256.trim().toLowerCase()
      : undefined;

  const nextSpecs = project.specs.map((spec) => {
    if (spec.label === 'Versi Rilis') {
      return { ...spec, value: `${nextVersion} (${manifest.releaseDate ?? project.releaseDate})` };
    }
    if (spec.label === 'Ukuran Biner' && nextSize && nextFilename) {
      return { ...spec, value: `${nextSize} (${nextFilename})` };
    }
    return spec;
  });

  const nextInstallMethods = project.installMethods.map((method) => {
    if (method.id === 'exe' || method.id === 'powershell') {
      return {
        ...method,
        fileSize: nextSize && nextFilename ? `${nextSize} (${nextFilename})` : method.fileSize,
        sha256: nextSha ?? method.sha256,
      };
    }
    return method;
  });

  return {
    ...project,
    version: nextVersion,
    downloadUrl: nextDownloadUrl,
    downloadFilename: nextFilename,
    specs: nextSpecs,
    installMethods: nextInstallMethods,
  };
}

export function useProductManifest(project: SoftwareProject): SoftwareProject {
  const url = project.manifestUrl;
  const [resolved, setResolved] = useState<SoftwareProject>(() => {
    if (url && manifestCache.has(url)) {
      return applyManifest(project, manifestCache.get(url)!);
    }
    return project;
  });

  useEffect(() => {
    if (!url) {
      setResolved(project);
      return;
    }

    const cached = manifestCache.get(url);
    if (cached) {
      setResolved(applyManifest(project, cached));
      return;
    }

    let cancelled = false;
    fetch(url, { headers: { Accept: 'application/json' } })
      .then((res) => (res.ok ? (res.json() as Promise<LiveManifest>) : null))
      .then((data) => {
        if (!data || cancelled) return;
        manifestCache.set(url, data);
        setResolved(applyManifest(project, data));
      })
      .catch(() => {
        // Silently keep static fallback data when offline or rate-limited
      });

    return () => {
      cancelled = true;
    };
  }, [project, url]);

  return resolved;
}
