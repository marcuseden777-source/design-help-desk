// Set SITE_URL to the verified public production origin at build time.
export function canonicalUrl(path: string): string | undefined {
  const siteUrl = process.env.SITE_URL;
  if (!siteUrl) return undefined;

  const base = URL.parse(siteUrl);
  if (!base || !['https:', 'http:'].includes(base.protocol)) return undefined;

  return new URL(path, base.origin).href;
}
