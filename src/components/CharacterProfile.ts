import { SECTION_BY_ID } from '../data/sections';
import type { CharacterProfile, WikiTag } from '../types/wiki';
import { escapeHtml, padNumber, prefersReducedMotion, renderIcon } from '../utils/dom';
import { renderCharacterPhoto } from './SectionRenderer';

function renderTag(tag: WikiTag): string {
  const variantClass = tag.variant && tag.variant !== 'default' ? ` ${tag.variant}` : '';
  return `<span class="tag${variantClass}">${escapeHtml(tag.label)}</span>`;
}

function isPlaceholderUrl(url: string): boolean {
  const trimmed = url.trim();
  return !trimmed || trimmed === '#';
}

export function renderCharacterProfiles(characters: CharacterProfile[]): string {
  return characters
    .map((char) => {
      const parentSection = SECTION_BY_ID.get(char.parentId)?.section;
      const parentLabel = parentSection?.navLabel ?? 'Cast';
      const tagsHtml = char.tags.map(renderTag).join('');

      const personalityHtml = char.personality
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join('');

      const messagesHtml = char.openingMessages
        .map(
          (message, idx) =>
            `<div class="msg${idx === 0 ? ' on' : ''}" data-msg-index="${idx}">${escapeHtml(message)}</div>`,
        )
        .join('');

      const msgCount = `01 / ${padNumber(char.openingMessages.length)}`;

      const npcsHtml = char.npcs
        .map(
          (npc) => `<div class="npc">
            <b>${escapeHtml(npc.name)}</b><span class="tag">${escapeHtml(npc.role)}</span>
            <p>${escapeHtml(npc.description)}</p>
          </div>`,
        )
        .join('');

      const linksHtml = char.links
        .map((link) => {
          if (isPlaceholderUrl(link.url)) {
            return `<a class="link-row" href="#" rel="noopener noreferrer" data-placeholder-link="true" data-link-label="${escapeHtml(link.label)}">
              <span>${escapeHtml(link.label)}</span>
              <span class="link-row-meta">
                <span class="link-hint" aria-hidden="true">Link coming soon</span>
                ${renderIcon('arrow-up-right')}
              </span>
            </a>`;
          }
          return `<a class="link-row" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(link.label)}</span>
            ${renderIcon('arrow-up-right')}
          </a>`;
        })
        .join('');

      return `<section class="section profile" id="${escapeHtml(char.id)}" data-parent="${escapeHtml(char.parentId)}" data-name="${escapeHtml(char.name)}">
  <a class="crumb" href="#${escapeHtml(char.parentId)}" data-goto="${escapeHtml(char.parentId)}">
    ${renderIcon('arrow-left')}${escapeHtml(parentLabel)}
  </a>
  <div class="profile-top">
    ${renderCharacterPhoto(char)}
    <div>
      <span class="char-no">${escapeHtml(char.number)}</span>
      <h2 class="profile-name">${escapeHtml(char.name)}</h2>
      <div class="char-tags">${tagsHtml}</div>
      <p>${escapeHtml(char.bio)}</p>
    </div>
  </div>
  <div class="acc">
    <div class="acc-item">
      <h3>
        <button class="acc-head" type="button" aria-expanded="false" aria-controls="${escapeHtml(char.id)}-pers">
          <span class="acc-ico">${renderIcon('user-round')}</span>
          <span class="acc-t">Personality</span>
          ${renderIcon('chevron-down', 'acc-chev')}
        </button>
      </h3>
      <div class="acc-body" id="${escapeHtml(char.id)}-pers" role="region" aria-label="Personality">
        <div class="acc-inner">
          <div class="acc-pad">${personalityHtml}</div>
        </div>
      </div>
    </div>

    <div class="acc-item">
      <h3>
        <button class="acc-head" type="button" aria-expanded="false" aria-controls="${escapeHtml(char.id)}-open">
          <span class="acc-ico">${renderIcon('message')}</span>
          <span class="acc-t">Opening Message</span>
          ${renderIcon('chevron-down', 'acc-chev')}
        </button>
      </h3>
      <div class="acc-body" id="${escapeHtml(char.id)}-open" role="region" aria-label="Opening Message">
        <div class="acc-inner">
          <div class="acc-pad">
            <div class="msgs">
              <div class="msgs-stage">${messagesHtml}</div>
              <div class="msg-nav">
                <button class="msg-btn" type="button" data-msg="-1" aria-label="Previous message">${renderIcon('arrow-left')}</button>
                <span class="msg-count" aria-live="polite">${msgCount}</span>
                <button class="msg-btn" type="button" data-msg="1" aria-label="Next message">${renderIcon('arrow-right')}</button>
                <span class="msg-copy-group">
                  <span class="msg-copy-status" aria-live="polite"></span>
                  <button class="msg-btn msg-copy-btn" type="button" data-msg-copy aria-label="Copy opening message" title="Copy opening message">${renderIcon('copy')}</button>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="acc-item">
      <h3>
        <button class="acc-head" type="button" aria-expanded="false" aria-controls="${escapeHtml(char.id)}-npc">
          <span class="acc-ico">${renderIcon('users')}</span>
          <span class="acc-t">NPCs</span>
          ${renderIcon('chevron-down', 'acc-chev')}
        </button>
      </h3>
      <div class="acc-body" id="${escapeHtml(char.id)}-npc" role="region" aria-label="NPCs">
        <div class="acc-inner">
          <div class="acc-pad">
            <div class="npc-list">${npcsHtml}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="acc-item">
      <h3>
        <button class="acc-head" type="button" aria-expanded="false" aria-controls="${escapeHtml(char.id)}-link">
          <span class="acc-ico">${renderIcon('link')}</span>
          <span class="acc-t">Character Links</span>
          ${renderIcon('chevron-down', 'acc-chev')}
        </button>
      </h3>
      <div class="acc-body" id="${escapeHtml(char.id)}-link" role="region" aria-label="Character Links">
        <div class="acc-inner">
          <div class="acc-pad">
            <div class="link-list">
              ${linksHtml}
              <span class="sr-only" data-link-status aria-live="polite"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;
    })
    .join('\n\n');
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function initProfileInteractions(onLayoutChange: () => void): void {
  const stageTimers = new WeakMap<HTMLElement, number>();
  const copyTimers = new WeakMap<HTMLElement, number>();
  const linkHintTimers = new WeakMap<HTMLElement, number>();

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    // 1. Accordion toggle
    const accHead = target.closest<HTMLButtonElement>('.acc-head');
    if (accHead) {
      const item = accHead.closest<HTMLElement>('.acc-item');
      if (!item) return;
      const isOpen = !item.classList.contains('open');
      item.classList.toggle('open', isOpen);
      accHead.setAttribute('aria-expanded', String(isOpen));
      window.setTimeout(onLayoutChange, 50);
      window.setTimeout(onLayoutChange, 520);
      return;
    }

    // 2. Directional opening message switcher with smooth height adjustment
    const msgBtn = target.closest<HTMLButtonElement>('[data-msg]');
    if (msgBtn) {
      const box = msgBtn.closest<HTMLElement>('.msgs');
      const stage = box?.querySelector<HTMLElement>('.msgs-stage');
      if (!box || !stage) return;

      const items = Array.from(stage.querySelectorAll<HTMLElement>('.msg'));
      if (items.length <= 1) return;

      const delta = Number(msgBtn.dataset.msg);
      const currentIdx = Math.max(0, items.findIndex((item) => item.classList.contains('on')));
      const nextIdx = (currentIdx + delta + items.length) % items.length;
      if (nextIdx === currentIdx) return;

      const currentEl = items[currentIdx];
      const nextEl = items[nextIdx];
      const reduced = prefersReducedMotion();

      const priorTimer = stageTimers.get(stage);
      if (priorTimer !== undefined) {
        window.clearTimeout(priorTimer);
      }

      if (!reduced) {
        const startHeight = stage.getBoundingClientRect().height;
        stage.style.height = `${startHeight}px`;
      }

      currentEl.classList.remove('on', 'msg-dir-next', 'msg-dir-prev');
      nextEl.classList.remove('msg-dir-next', 'msg-dir-prev');
      nextEl.classList.add('on');

      if (!reduced) {
        nextEl.classList.add(delta > 0 ? 'msg-dir-next' : 'msg-dir-prev');
        const targetHeight = nextEl.offsetHeight;
        void stage.offsetHeight;
        stage.style.height = `${targetHeight}px`;

        const timerId = window.setTimeout(() => {
          stage.style.height = '';
          stageTimers.delete(stage);
          onLayoutChange();
        }, 400);
        stageTimers.set(stage, timerId);
      } else {
        stage.style.height = '';
        onLayoutChange();
      }

      const counter = box.querySelector<HTMLElement>('.msg-count');
      if (counter) {
        counter.textContent = `${padNumber(nextIdx + 1)} / ${padNumber(items.length)}`;
      }
      return;
    }

    // 3. Copy active opening message
    const copyBtn = target.closest<HTMLButtonElement>('[data-msg-copy]');
    if (copyBtn) {
      const box = copyBtn.closest<HTMLElement>('.msgs');
      const activeMsg = box?.querySelector<HTMLElement>('.msg.on');
      const statusEl = box?.querySelector<HTMLElement>('.msg-copy-status');
      const text = activeMsg?.textContent?.trim() ?? '';
      if (!text) return;

      void copyTextToClipboard(text).then((copied) => {
        if (!copied) return;
        const priorTimer = copyTimers.get(copyBtn);
        if (priorTimer !== undefined) {
          window.clearTimeout(priorTimer);
        }

        copyBtn.classList.add('is-copied');
        copyBtn.innerHTML = renderIcon('check');
        if (statusEl) {
          statusEl.textContent = 'Copied';
          statusEl.classList.add('is-visible');
        }

        const timerId = window.setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          copyBtn.innerHTML = renderIcon('copy');
          if (statusEl) {
            statusEl.classList.remove('is-visible');
            window.setTimeout(() => {
              if (!statusEl.classList.contains('is-visible')) {
                statusEl.textContent = '';
              }
            }, 240);
          }
          copyTimers.delete(copyBtn);
        }, 1800);
        copyTimers.set(copyBtn, timerId);
      });
      return;
    }

    // 4. Safe placeholder external links (href="#")
    const placeholderLink = target.closest<HTMLAnchorElement>('[data-placeholder-link="true"]');
    if (placeholderLink) {
      event.preventDefault();

      const priorTimer = linkHintTimers.get(placeholderLink);
      if (priorTimer !== undefined) {
        window.clearTimeout(priorTimer);
      }

      placeholderLink.classList.add('show-hint');
      const liveRegion = placeholderLink
        .closest('.link-list')
        ?.querySelector<HTMLElement>('[data-link-status]');
      const label = placeholderLink.dataset.linkLabel ?? 'Link';
      if (liveRegion) {
        liveRegion.textContent = `${label}: Link coming soon`;
      }

      const timerId = window.setTimeout(() => {
        placeholderLink.classList.remove('show-hint');
        linkHintTimers.delete(placeholderLink);
      }, 2200);
      linkHintTimers.set(placeholderLink, timerId);
    }
  });
}
