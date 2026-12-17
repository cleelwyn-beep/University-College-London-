import type { SidebarController } from '../components/Sidebar';
import type { RouterController } from './router';
import type { SearchController } from './search';

export function initKeyboard(
  sidebar: SidebarController,
  router: RouterController,
  search: SearchController,
): void {
  const mobileMq = window.matchMedia('(max-width: 900px)');

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (event.target === search.input && search.input.value) {
        search.clear();
        return;
      }
      sidebar.closeMenu(true);
      return;
    }

    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable]')) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    if (event.key === '/') {
      event.preventDefault();
      if (mobileMq.matches) {
        sidebar.openMenu();
      }
      search.input.focus();
      return;
    }

    if (event.shiftKey) return;

    const current = router.getState();

    if (event.key === 'ArrowLeft') {
      router.goPrev();
      return;
    }

    if (event.key === 'ArrowRight') {
      if (current?.kind === 'profile') {
        router.goSiblingProfileNext();
      } else {
        router.goNext();
      }
    }
  });
}
