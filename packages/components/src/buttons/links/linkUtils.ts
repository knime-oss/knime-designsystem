export function isExternalUrl(url: string): boolean {
  const normalized = url.trim();
  if (!normalized) {
    return false;
  }

  if (
    normalized.startsWith("#") ||
    (normalized.startsWith("/") && !normalized.startsWith("//")) ||
    normalized.startsWith("./") ||
    normalized.startsWith("../") ||
    normalized.startsWith("?")
  ) {
    return false;
  }

  return true;
}
