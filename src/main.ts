import './styles/main.css';

import { initProfileInteractions, renderCharacterProfiles } from './components/CharacterProfile';
import { renderHero } from './components/Hero';
import { renderIconSprite } from './components/IconSprite';
import { renderPager } from './components/Pager';
import { initReadingProgress, renderReadingProgress } from './components/ReadingProgress';
import { renderAllSections } from './components/SectionRenderer';
import { initSidebar, renderSidebar } from './components/Sidebar';
import { renderTopbar } from './components/Topbar';
import { CHARACTERS } from './data/characters';
import { ALL_SECTIONS, NAV_GROUPS } from './data/sections';
import { SITE_CONFIG } from './data/site';
import { initKeyboard } from './utils/keyboard';
import { initRouter } from './utils/router';
import { initSearch } from './utils/search';
import { initTheme } from './utils/theme';

function mountApp(): void {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = [
    renderIconSprite(),
    `<a class="skip" href="#main">Skip to content</a>`,
    renderTopbar(),
    renderReadingProgress(),
    renderSidebar(SITE_CONFIG, NAV_GROUPS),
    `<main class="main" id="main" tabindex="-1">`,
    renderHero(SITE_CONFIG),
    `<div class="content">`,
    renderAllSections(ALL_SECTIONS),
    renderCharacterProfiles(CHARACTERS),
    renderPager(),
    `<div class="content-spacer" aria-hidden="true"></div>`,
    `</div>`,
    `</main>`,
  ].join('\n');

  initTheme();
  const sidebar = initSidebar();
  const readingProgress = initReadingProgress();
  const router = initRouter(sidebar, readingProgress);
  const search = initSearch(sidebar, router);
  initKeyboard(sidebar, router, search);
  initProfileInteractions(() => readingProgress.refresh());

  router.boot();
}

mountApp();
