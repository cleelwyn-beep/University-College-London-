import type { IconName } from '../types/wiki';

const ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ESCAPE_MAP[char] ?? char);
}

export function padNumber(n: number): string {
  return String(n).padStart(2, '0');
}

export function renderIcon(name: IconName, extraClass = ''): string {
  const cls = extraClass ? `i ${extraClass}` : 'i';
  return `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
}

export function resolveAssetUrl(relativePath: string): string {
  if (/^(https?:)?\/\//.test(relativePath) || relativePath.startsWith('data:')) {
    return relativePath;
  }
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}

export const reduceMotionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

export function prefersReducedMotion(): boolean {
  return reduceMotionMedia.matches;
}

/**
 * Jumps immediately to the requested vertical scroll offset with zero smooth-scroll
 * animation, bypassing `html { scroll-behavior: smooth }` on all browsers (including iOS Safari).
 */
export function scrollToInstant(top = 0): void {
  const targetY = Math.max(0, Math.round(top));
  const html = document.documentElement;
  const body = document.body;
  const prevHtmlBehavior = html.style.scrollBehavior;
  const prevBodyBehavior = body.style.scrollBehavior;

  html.style.scrollBehavior = 'auto';
  body.style.scrollBehavior = 'auto';

  try {
    window.scrollTo({ top: targetY, left: 0, behavior: 'instant' as ScrollBehavior });
  } catch {
    window.scrollTo(0, targetY);
  }
  html.scrollTop = targetY;
  body.scrollTop = targetY;

  // Flush layout so the instant jump commits before restoring scrollBehavior
  void html.offsetHeight;

  html.style.scrollBehavior = prevHtmlBehavior;
  body.style.scrollBehavior = prevBodyBehavior;
}

export function scrollToTopInstant(): void {
  scrollToInstant(0);
}

