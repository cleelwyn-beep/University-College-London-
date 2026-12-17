import type { SidebarController } from '../components/Sidebar';
import { ALL_SECTIONS } from '../data/sections';
import type { RouterController } from './router';

export interface SearchController {
  input: HTMLInputElement;
  clear: () => void;
}

function foldText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function initSearch(
  sidebar: SidebarController,
  router: RouterController,
): SearchController {
  const input = document.getElementById('navSearch') as HTMLInputElement;
  const clearBtn = document.getElementById('navSearchClear') as HTMLButtonElement;
  const emptyMsg = document.getElementById('navSearchEmpty') as HTMLElement;

  const navLabelsFolded = ALL_SECTIONS.map(({ section }) => foldText(section.navLabel));

  const filterNav = () => {
    const query = foldText(input.value);
    let anyVisible = false;

    for (const group of sidebar.navGroups) {
      const labelEl = group.querySelector('.nav-label');
      const groupName = foldText(labelEl?.textContent ?? '');
      let visibleInGroup = 0;

      const items = Array.from(group.querySelectorAll<HTMLAnchorElement>('.nav-item'));
      for (const item of items) {
        const idx = sidebar.navItems.indexOf(item);
        const matches =
          !query ||
          (idx >= 0 && navLabelsFolded[idx].includes(query)) ||
          groupName.includes(query);
        item.classList.toggle('is-filtered', !matches);
        if (matches) visibleInGroup++;
      }

      group.classList.toggle('is-filtered', visibleInGroup === 0);
      if (visibleInGroup > 0) anyVisible = true;
    }

    emptyMsg.hidden = anyVisible;
    sidebar.updateIndicator(true);
  };

  const clear = () => {
    input.value = '';
    filterNav();
  };

  input.addEventListener('input', filterNav);
  input.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const firstMatchIdx = sidebar.navItems.findIndex(
      (item) => !item.classList.contains('is-filtered'),
    );
    if (firstMatchIdx >= 0) {
      router.goToSlide(firstMatchIdx, { history: 'push', animate: true });
      sidebar.closeMenu(false);
    }
  });

  clearBtn.addEventListener('click', () => {
    clear();
    input.focus();
  });

  return { input, clear };
}
