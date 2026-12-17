import { renderIcon } from '../utils/dom';

export function renderPager(): string {
  return `<nav class="pager" id="pager" aria-label="Section pager">
    <button class="pager-btn" id="prevBtn" type="button">
      ${renderIcon('arrow-left')}
      <span class="lbl"></span>
    </button>
    <span class="pager-count" id="pagerCount" aria-live="polite"></span>
    <button class="pager-btn" id="nextBtn" type="button">
      <span class="lbl"></span>
      ${renderIcon('arrow-right', 'i-next')}
    </button>
  </nav>`;
}
