import type { ReadingProgressController } from '../components/ReadingProgress';
import type { SidebarController } from '../components/Sidebar';
import { CHARACTER_BY_ID, getCharactersByParent } from '../data/characters';
import { ALL_SECTIONS, SECTION_BY_ID } from '../data/sections';
import { SITE_CONFIG } from '../data/site';
import { padNumber, prefersReducedMotion, scrollToInstant, scrollToTopInstant } from './dom';

export type ViewState =
  | { kind: 'slide'; index: number; id: string }
  | { kind: 'profile'; profileId: string; parentIndex: number; parentId: string };

type HistoryMode = 'push' | 'replace' | 'none';
type AnimationKind =
  | 'none'
  | 'anim-slide-right'
  | 'anim-slide-left'
  | 'anim-profile-enter'
  | 'anim-profile-exit';

export interface RouterController {
  boot: () => void;
  goToSlide: (index: number, options?: { history?: HistoryMode; animate?: boolean }) => void;
  goToSlideById: (id: string, options?: { history?: HistoryMode; animate?: boolean }) => void;
  goToProfile: (
    profileId: string,
    options?: {
      history?: HistoryMode;
      animate?: boolean;
      transition?: AnimationKind;
    },
  ) => void;
  goPrev: () => void;
  goNext: () => void;
  goSiblingProfileNext: () => void;
  getState: () => ViewState | null;
}

const ANIM_CLASSES: AnimationKind[] = [
  'anim-slide-right',
  'anim-slide-left',
  'anim-profile-enter',
  'anim-profile-exit',
];

function replayAnimation(elements: (HTMLElement | null)[], animClass: AnimationKind): void {
  for (const el of elements) {
    if (!el) continue;
    el.classList.remove(...ANIM_CLASSES);
    if (animClass !== 'none') {
      void el.offsetWidth;
      el.classList.add(animClass);
    }
  }
}

function replayHeroChoreography(hero: HTMLElement | null, about: HTMLElement | null, enabled: boolean): void {
  if (!hero || !about) return;
  hero.classList.remove('hero-choreo');
  about.classList.remove('about-choreo');
  if (!enabled || prefersReducedMotion()) return;
  void hero.offsetWidth;
  hero.classList.add('hero-choreo');
  about.classList.add('about-choreo');
}

export function initRouter(
  sidebar: SidebarController,
  readingProgress: ReadingProgressController,
): RouterController {
  const heroEl = document.getElementById('overview');
  const aboutEl = document.getElementById('about');
  const allSectionEls = Array.from(document.querySelectorAll<HTMLElement>('.section[id]'));
  const prevBtn = document.getElementById('prevBtn') as HTMLButtonElement;
  const nextBtn = document.getElementById('nextBtn') as HTMLButtonElement;
  const prevLabel = prevBtn.querySelector('.lbl') as HTMLElement;
  const nextLabel = nextBtn.querySelector('.lbl') as HTMLElement;
  const pagerCount = document.getElementById('pagerCount') as HTMLElement;
  const barGroup = document.getElementById('barGroup') as HTMLElement;
  const barName = document.getElementById('barName') as HTMLElement;

  let state: ViewState | null = null;
  const savedParentScroll = new Map<string, number>();

  const syncHistory = (id: string, mode: HistoryMode) => {
    if (mode === 'none') return;
    const hash = `#${id}`;
    try {
      if (mode === 'push') {
        if (window.location.hash !== hash) {
          history.pushState({ id }, '', hash);
        }
      } else {
        history.replaceState({ id }, '', hash);
      }
    } catch {
      // History API unavailable in restricted contexts
    }
  };

  const syncNavActive = (activeIndex: number, immediateIndicator: boolean) => {
    sidebar.navItems.forEach((item, idx) => {
      const isActive = idx === activeIndex;
      item.classList.toggle('active', isActive);
      if (isActive) {
        item.setAttribute('aria-current', 'page');
      } else {
        item.removeAttribute('aria-current');
      }
    });
    sidebar.updateIndicator(immediateIndicator);
  };

  const goToSlide = (
    rawIndex: number,
    options: { history?: HistoryMode; animate?: boolean; immediateIndicator?: boolean } = {},
  ) => {
    const index = Math.max(0, Math.min(ALL_SECTIONS.length - 1, rawIndex));
    const entry = ALL_SECTIONS[index];
    if (!entry) return;

    // Avoid redundant re-animation or duplicate history if already viewing this slide
    if (state?.kind === 'slide' && state.index === index) {
      return;
    }

    const prevState = state;
    const { section, groupLabel } = entry;
    const isOverview = Boolean(section.isOverview);
    const shouldAnimate = options.animate !== false && !prefersReducedMotion();

    let animClass: AnimationKind = 'none';
    if (shouldAnimate && prevState) {
      if (prevState.kind === 'profile') {
        animClass = index <= prevState.parentIndex ? 'anim-profile-exit' : 'anim-slide-right';
      } else {
        animClass = index >= prevState.index ? 'anim-slide-right' : 'anim-slide-left';
      }
    }

    // Restore saved scroll position only when returning from a character profile to its parent cast section
    let restoreScrollY: number | null = null;
    if (prevState?.kind === 'profile') {
      if (section.id === prevState.parentId && savedParentScroll.has(section.id)) {
        restoreScrollY = savedParentScroll.get(section.id) ?? 0;
      }
      savedParentScroll.delete(prevState.parentId);
    }

    state = { kind: 'slide', index, id: section.id };

    // Hide outgoing content and jump to y=0 BEFORE activating/painting incoming sections
    // so the previous section is never visibly dragged upward
    heroEl?.classList.remove('active', ...ANIM_CLASSES, 'hero-choreo');
    aboutEl?.classList.remove('about-choreo');
    for (const sec of allSectionEls) {
      sec.classList.remove('active', ...ANIM_CLASSES);
    }

    if (restoreScrollY === null) {
      scrollToTopInstant();
    }

    heroEl?.classList.toggle('active', isOverview);
    for (const sec of allSectionEls) {
      const isActive = isOverview ? sec.id === 'about' : sec.id === section.id;
      sec.classList.toggle('active', isActive);
    }

    document.body.classList.toggle('inner', !isOverview);
    syncNavActive(index, Boolean(options.immediateIndicator || !prevState));

    const hasPrev = index > 0;
    const hasNext = index < ALL_SECTIONS.length - 1;
    const prevSection = hasPrev ? ALL_SECTIONS[index - 1].section : null;
    const nextSection = hasNext ? ALL_SECTIONS[index + 1].section : null;

    prevBtn.classList.toggle('off', !hasPrev);
    prevBtn.disabled = !hasPrev;
    prevLabel.textContent = prevSection ? prevSection.navLabel : '';
    prevBtn.setAttribute('aria-label', prevSection ? `Previous: ${prevSection.navLabel}` : '');

    nextBtn.classList.toggle('off', !hasNext);
    nextBtn.disabled = !hasNext;
    nextLabel.textContent = nextSection ? nextSection.navLabel : '';
    nextBtn.setAttribute('aria-label', nextSection ? `Next: ${nextSection.navLabel}` : '');

    pagerCount.textContent = `${padNumber(index + 1)} / ${padNumber(ALL_SECTIONS.length)}`;
    barName.textContent = section.navLabel;
    barGroup.textContent = groupLabel;
    document.title = isOverview
      ? SITE_CONFIG.documentTitle
      : `${section.navLabel} — ${SITE_CONFIG.titleSuffix}`;

    // Commit final instant scroll position before starting entrance animation
    if (restoreScrollY !== null) {
      scrollToInstant(restoreScrollY);
    } else {
      scrollToTopInstant();
    }

    if (isOverview) {
      replayAnimation([heroEl, aboutEl], animClass);
      replayHeroChoreography(heroEl, aboutEl, true);
    } else {
      replayHeroChoreography(heroEl, aboutEl, false);
      const activeSection = document.getElementById(section.id);
      replayAnimation([activeSection], animClass);
    }

    syncHistory(section.id, options.history ?? 'push');
    readingProgress.refresh();
  };

  const goToSlideById = (
    id: string,
    options: { history?: HistoryMode; animate?: boolean } = {},
  ) => {
    const entry = SECTION_BY_ID.get(id);
    if (!entry) return;
    goToSlide(entry.index, options);
  };

  const goToProfile = (
    profileId: string,
    options: {
      history?: HistoryMode;
      animate?: boolean;
      transition?: AnimationKind;
      immediateIndicator?: boolean;
    } = {},
  ) => {
    const character = CHARACTER_BY_ID.get(profileId);
    const profileEl = document.getElementById(profileId);
    if (!character || !profileEl) return;

    if (state?.kind === 'profile' && state.profileId === profileId) {
      return;
    }

    const prevState = state;
    const parentEntry = SECTION_BY_ID.get(character.parentId);
    const parentIndex = parentEntry?.index ?? 0;
    const parentLabel = parentEntry?.section.navLabel ?? 'Cast';
    const shouldAnimate = options.animate !== false && !prefersReducedMotion();

    // Save the cast list scroll position before drilling into a profile
    if (prevState?.kind === 'slide' && prevState.id === character.parentId) {
      savedParentScroll.set(character.parentId, window.scrollY);
    }

    const animClass: AnimationKind = shouldAnimate
      ? options.transition ?? 'anim-profile-enter'
      : 'none';

    state = {
      kind: 'profile',
      profileId,
      parentIndex,
      parentId: character.parentId,
    };

    // Hide outgoing content and jump cleanly to y=0 before revealing the profile
    heroEl?.classList.remove('active', ...ANIM_CLASSES, 'hero-choreo');
    replayHeroChoreography(heroEl, aboutEl, false);
    for (const sec of allSectionEls) {
      sec.classList.remove('active', ...ANIM_CLASSES);
    }
    scrollToTopInstant();

    profileEl.classList.add('active');
    document.body.classList.add('inner');
    syncNavActive(parentIndex, Boolean(options.immediateIndicator || !prevState));

    // Always guard previous button so returning to parent Cast section is visible and enabled
    prevBtn.classList.remove('off');
    prevBtn.disabled = false;
    prevLabel.textContent = parentLabel;
    prevBtn.setAttribute('aria-label', `Back to ${parentLabel}`);

    nextBtn.classList.add('off');
    nextBtn.disabled = true;
    nextLabel.textContent = '';
    nextBtn.setAttribute('aria-label', '');

    pagerCount.textContent = 'Profile';
    barName.textContent = character.name;
    barGroup.textContent = parentLabel;
    document.title = `${character.name} — ${parentLabel} | ${SITE_CONFIG.titleSuffix}`;

    scrollToTopInstant();
    replayAnimation([profileEl], animClass);

    syncHistory(profileId, options.history ?? 'push');
    readingProgress.refresh();
  };

  const resolveHash = (hash: string, historyMode: HistoryMode, animate: boolean) => {
    const targetId = hash.replace(/^#/, '');
    if (targetId && CHARACTER_BY_ID.has(targetId)) {
      goToProfile(targetId, { history: historyMode, animate });
      return;
    }
    const sectionEntry = targetId ? SECTION_BY_ID.get(targetId) : undefined;
    if (sectionEntry) {
      goToSlide(sectionEntry.index, { history: historyMode, animate });
      return;
    }
    goToSlide(0, { history: historyMode, animate });
  };

  const goPrev = () => {
    if (!state) return;
    if (state.kind === 'profile') {
      goToSlide(state.parentIndex, { history: 'push', animate: true });
      return;
    }
    if (state.index > 0) {
      goToSlide(state.index - 1, { history: 'push', animate: true });
    }
  };

  const goNext = () => {
    if (!state) return;
    if (state.kind === 'profile') return;
    if (state.index < ALL_SECTIONS.length - 1) {
      goToSlide(state.index + 1, { history: 'push', animate: true });
    }
  };

  const goSiblingProfileNext = () => {
    if (state?.kind !== 'profile') return;
    const activeProfileId = state.profileId;
    const siblings = getCharactersByParent(state.parentId);
    if (siblings.length <= 1) return;
    const currentIdx = siblings.findIndex((char) => char.id === activeProfileId);
    if (currentIdx < 0) return;
    const nextChar = siblings[(currentIdx + 1) % siblings.length];
    goToProfile(nextChar.id, {
      history: 'push',
      animate: true,
      transition: 'anim-slide-right',
    });
  };

  // Wire sidebar clicks
  sidebar.navItems.forEach((item, index) => {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      goToSlide(index, { history: 'push', animate: true });
      sidebar.closeMenu(false);
    });
  });

  // Wire pager buttons
  prevBtn.addEventListener('click', goPrev);
  nextBtn.addEventListener('click', goNext);

  // Wire character card profile links & profile breadcrumbs
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const profileTrigger = target.closest<HTMLElement>('[data-profile]');
    if (profileTrigger?.dataset.profile) {
      event.preventDefault();
      goToProfile(profileTrigger.dataset.profile, { history: 'push', animate: true });
      return;
    }

    const gotoTrigger = target.closest<HTMLElement>('[data-goto]');
    if (gotoTrigger?.dataset.goto) {
      event.preventDefault();
      goToSlideById(gotoTrigger.dataset.goto, { history: 'push', animate: true });
    }
  });

  // Unified browser Back/Forward + manual hash navigation
  const onLocationChange = () => {
    resolveHash(window.location.hash, 'none', true);
  };
  window.addEventListener('popstate', onLocationChange);
  window.addEventListener('hashchange', onLocationChange);

  const boot = () => {
    if ('scrollRestoration' in history) {
      try {
        history.scrollRestoration = 'manual';
      } catch {
        // Ignore in restricted contexts
      }
    }
    resolveHash(window.location.hash, 'replace', false);

    // Override any native browser fragment-anchor jump on direct #section deep links
    window.requestAnimationFrame(() => {
      if (window.scrollY > 0) {
        scrollToTopInstant();
        readingProgress.refresh();
      }
    });
  };

  return {
    boot,
    goToSlide,
    goToSlideById,
    goToProfile,
    goPrev,
    goNext,
    goSiblingProfileNext,
    getState: () => state,
  };
}
