import { prefersReducedMotion } from './dom';

const THEME_KEY = 'ucl-wiki-theme';

type Theme = 'light' | 'dark';

function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function writeStoredTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage unavailable (e.g. private browsing restrictions)
  }
}

export function initTheme(): void {
  const root = document.documentElement;
  const themeButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]'));
  const darkMq = window.matchMedia('(prefers-color-scheme: dark)');

  let fallbackTimer: number | null = null;
  let activeTransition: ViewTransition | null = null;

  const commitTheme = (theme: Theme) => {
    root.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    for (const btn of themeButtons) {
      btn.setAttribute('aria-checked', String(isDark));
    }
  };

  const applyTheme = (theme: Theme, animate: boolean) => {
    // Cancel any in-flight fallback timer so rapid clicks never stutter or get stuck
    if (fallbackTimer !== null) {
      window.clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }

    if (!animate || prefersReducedMotion()) {
      root.classList.remove('theme-anim');
      commitTheme(theme);
      return;
    }

    // Prefer View Transitions API for silky full-document crossfade
    if (typeof document.startViewTransition === 'function') {
      if (activeTransition) {
        try {
          activeTransition.skipTransition();
        } catch {
          // Ignore already-finished transition
        }
      }
      root.classList.remove('theme-anim');
      try {
        const transition = document.startViewTransition(() => {
          commitTheme(theme);
        });
        activeTransition = transition;
        transition.finished.finally(() => {
          if (activeTransition === transition) {
            activeTransition = null;
          }
        });
        return;
      } catch {
        activeTransition = null;
      }
    }

    // Graceful CSS transition fallback
    root.classList.add('theme-anim');
    commitTheme(theme);
    fallbackTimer = window.setTimeout(() => {
      root.classList.remove('theme-anim');
      fallbackTimer = null;
    }, 500);
  };

  for (const button of themeButtons) {
    button.addEventListener('click', () => {
      const next: Theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      writeStoredTheme(next);
      applyTheme(next, true);
    });
  }

  darkMq.addEventListener?.('change', (event) => {
    if (!readStoredTheme()) {
      applyTheme(event.matches ? 'dark' : 'light', true);
    }
  });

  const initial: Theme =
    (root.getAttribute('data-theme') as Theme | null) ||
    readStoredTheme() ||
    (darkMq.matches ? 'dark' : 'light');

  applyTheme(initial, false);
}
