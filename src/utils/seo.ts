import { siteConfig } from '../constants/siteConfig';

export function buildPageTitle(pageTitle: string): string {
  return `${pageTitle} | ${siteConfig.name}`;
}

export function buildMetaDescription(description: string): string {
  return description.length > 160 ? description.slice(0, 157) + '...' : description;
}

export function buildOgImageUrl(imagePath?: string): string {
  if (!imagePath) return `${siteConfig.url}${siteConfig.ogImage}`;
  if (imagePath.startsWith('http')) return imagePath;
  return `${siteConfig.url}${imagePath}`;
}
