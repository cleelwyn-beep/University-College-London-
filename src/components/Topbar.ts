import { renderIcon } from '../utils/dom';

export function renderTopbar(): string {
  return `<header class="topbar" id="topbar">
    <button class="menu-btn" id="menuBtn" type="button" aria-label="Open menu" aria-controls="sidebar" aria-expanded="false">
      ${renderIcon('menu')}
    </button>
    <div class="bar-title">
      <span class="bar-group" id="barGroup"></span>
      <span class="bar-name" id="barName"></span>
    </div>
    <button class="theme-icon" type="button" role="switch" aria-checked="false" aria-label="Dark mode" data-theme-toggle>
      ${renderIcon('sun', 'i-sun')}
      ${renderIcon('moon', 'i-moon')}
    </button>
  </header>`;
}
