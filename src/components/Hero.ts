import type { SiteConfig } from '../types/wiki';
import { escapeHtml, renderIcon } from '../utils/dom';

export function renderHero(config: SiteConfig): string {
  const { hero } = config;
  const statsHtml = hero.stats
    .map(
      (stat, index) => `
      <div class="stat-item" style="--stat-i:${index}">
        <div class="stat-value">${escapeHtml(stat.value)}</div>
        <div class="stat-label">${escapeHtml(stat.label)}</div>
      </div>`,
    )
    .join('');

  return `<header class="hero" id="overview">
    <div class="hero-art" aria-hidden="true">
      <svg viewBox="0 0 400 200">
        <path d="M20 70 200 12 380 70Z M52 64 200 22 348 64"/>
        <path d="M20 70h360v14H20zM30 172h340v8H30zM14 180h372v8H14zM6 188h388v8H6z"/>
        <path d="M41 88h18v84H41zM101 88h18v84h-18zM161 88h18v84h-18zM221 88h18v84h-18zM281 88h18v84h-18zM341 88h18v84h-18z"/>
      </svg>
    </div>
    <div class="hero-mark" aria-hidden="true">${escapeHtml(hero.watermarkYear)}</div>
    <div class="hero-top">
      <div class="hero-meta">${renderIcon('map-pin')}${escapeHtml(hero.metaLocation)}</div>
      <div class="hero-stamp" aria-hidden="true">${escapeHtml(hero.romanStamp)}</div>
    </div>
    <h1>${escapeHtml(hero.titlePrimary)}<br><em>${escapeHtml(hero.titleAccent)}</em></h1>
    <p class="hero-tagline">${escapeHtml(hero.tagline)}</p>
    <div class="hero-stats">${statsHtml}</div>
  </header>`;
}
