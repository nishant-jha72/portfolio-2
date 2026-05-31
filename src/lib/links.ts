export function isExternalHref(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function isHashHref(href: string): boolean {
  return href.startsWith("#");
}

export function isMailtoHref(href: string): boolean {
  return href.startsWith("mailto:");
}
