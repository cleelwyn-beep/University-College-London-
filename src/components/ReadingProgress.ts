export interface ReadingProgressController {
  refresh: () => void;
}

export function renderReadingProgress(): string {
  return `<div class="reading-progress" id="readingProgress" aria-hidden="true">
    <span class="reading-progress-fill" id="readingProgressFill"></span>
  </div>`;
}

export function initReadingProgress(): ReadingProgressController {
  const bar = document.getElementById('readingProgress');
  const fill = document.getElementById('readingProgressFill');

  let rafId = 0;

  const update = () => {
    rafId = 0;
    if (!bar || !fill) return;
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    if (scrollable <= 24) {
      bar.classList.remove('is-visible');
      fill.style.transform = 'scaleX(0)';
      return;
    }
    const progress = Math.max(0, Math.min(1, window.scrollY / scrollable));
    bar.classList.add('is-visible');
    fill.style.transform = `scaleX(${progress.toFixed(4)})`;
  };

  const scheduleUpdate = () => {
    if (rafId) return;
    rafId = window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });

  return {
    refresh: () => {
      update();
      // Re-check after layout/animations settle
      window.requestAnimationFrame(update);
    },
  };
}
