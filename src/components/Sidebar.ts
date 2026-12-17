import type { NavGroup, SiteConfig } from '../types/wiki';
import { escapeHtml, prefersReducedMotion, renderIcon } from '../utils/dom';

export interface SidebarController {
  openMenu: () => void;
  closeMenu: (restoreFocus?: boolean) => void;
  updateIndicator: (immediate?: boolean) => void;
  navItems: HTMLAnchorElement[];
  navGroups: HTMLElement[];
}

export function renderSidebar(config: SiteConfig, groups: NavGroup[]): string {
  const groupsHtml = groups
    .map((group) => {
      const itemsHtml = group.sections
        .map((section) => {
          const wipDot = section.wip
            ? ` <span class="wip-dot" role="img" aria-label="Work in progress" title="Work in progress"></span>`
            : '';
          return `    <a href="#${escapeHtml(section.id)}" class="nav-item" data-slide="${escapeHtml(section.id)}"><span class="icon">${renderIcon(section.icon)}</span> ${escapeHtml(section.navLabel)}${wipDot}</a>`;
        })
        .join('\n');

      return `  <div class="nav-section" data-group-id="${escapeHtml(group.id)}">
    <div class="nav-label">${escapeHtml(group.label)}</div>
${itemsHtml}
  </div>`;
    })
    .join('\n\n');

  return `<aside class="sidebar" id="sidebar">
  <div class="sidebar-logo">
    <button class="menu-close" id="menuClose" type="button" aria-label="Close menu">${renderIcon('x')}</button>
    <div class="mono-mark" aria-hidden="true">${escapeHtml(config.monogram)}</div>
    <div class="emblem">${escapeHtml(config.emblem)}</div>
    <div class="uni-name">${escapeHtml(config.universityName)}</div>
    <div class="logo-row">
      <div class="fiction-tag">${escapeHtml(config.fictionTag)}</div>
      <button class="theme-icon" type="button" role="switch" aria-checked="false" aria-label="Dark mode" data-theme-toggle>
        ${renderIcon('sun', 'i-sun')}
        ${renderIcon('moon', 'i-moon')}
      </button>
    </div>
  </div>

  <div class="search" role="search">
    ${renderIcon('search', 'search-ico')}
    <input id="navSearch" class="search-input" type="search" placeholder="Search the archive" aria-label="Search the archive" autocomplete="off" spellcheck="false" enterkeyhint="search">
    <button class="search-clear" id="navSearchClear" type="button" aria-label="Clear search">${renderIcon('x')}</button>
    <kbd class="search-kbd" aria-hidden="true">/</kbd>
  </div>
  <p class="search-empty" id="navSearchEmpty" role="status" hidden>No matching pages</p>

  <nav class="sidebar-nav" id="sidebarNav" aria-label="Archive contents">
    <span class="nav-indicator" id="navIndicator" aria-hidden="true"></span>
${groupsHtml}
  </nav>
</aside>

<div class="sidebar-overlay" id="sidebarOverlay" aria-hidden="true"></div>`;
}

export function initSidebar(): SidebarController {
  const sidebar = document.getElementById('sidebar') as HTMLElement;
  const sidebarNav = document.getElementById('sidebarNav') as HTMLElement;
  const indicator = document.getElementById('navIndicator') as HTMLElement;
  const overlay = document.getElementById('sidebarOverlay') as HTMLElement;
  const menuBtn = document.getElementById('menuBtn') as HTMLButtonElement;
  const closeBtn = document.getElementById('menuClose') as HTMLButtonElement;
  const navItems = Array.from(sidebar.querySelectorAll<HTMLAnchorElement>('.nav-item'));
  const navGroups = Array.from(sidebar.querySelectorAll<HTMLElement>('.nav-section'));

  let hasPositionedOnce = false;

  const updateIndicator = (immediate = false) => {
    const activeItem = sidebarNav.querySelector<HTMLAnchorElement>('.nav-item.active');
    if (!activeItem || activeItem.classList.contains('is-filtered')) {
      indicator.classList.remove('is-visible');
      return;
    }

    const navRect = sidebarNav.getBoundingClientRect();
    const itemRect = activeItem.getBoundingClientRect();
    const height = Math.max(0, itemRect.height - 14);
    if (height <= 0) {
      indicator.classList.remove('is-visible');
      return;
    }

    const top = itemRect.top - navRect.top + 7;
    const left = itemRect.left - navRect.left;
    const skipAnim = immediate || !hasPositionedOnce || prefersReducedMotion();

    if (skipAnim) {
      indicator.classList.add('no-anim');
    }

    indicator.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    indicator.style.height = `${height}px`;
    indicator.classList.add('is-visible');
    sidebarNav.classList.add('has-indicator');

    if (skipAnim) {
      void indicator.offsetWidth;
      indicator.classList.remove('no-anim');
    }

    hasPositionedOnce = true;
  };

  const openMenu = () => {
    sidebar.classList.add('open');
    overlay.classList.add('show');
    menuBtn.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'true');
    updateIndicator(true);
    closeBtn.focus({ preventScroll: true });
  };

  const closeMenu = (restoreFocus = false) => {
    if (!sidebar.classList.contains('open')) return;
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
    menuBtn.classList.remove('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus) {
      menuBtn.focus({ preventScroll: true });
    }
  };

  menuBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', () => closeMenu(true));
  overlay.addEventListener('click', () => closeMenu(false));
  window.addEventListener('resize', () => updateIndicator(true), { passive: true });

  return {
    openMenu,
    closeMenu,
    updateIndicator,
    navItems,
    navGroups,
  };
}
