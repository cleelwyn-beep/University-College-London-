import { getCharactersByParent } from '../data/characters';
import type { IndexedSection } from '../data/sections';
import type {
  CalloutBlock,
  CharacterProfile,
  EmptyBlock,
  InfoFactRow,
  SectionBlock,
  TimelineEntry,
  WikiCard,
  WikiTag,
} from '../types/wiki';
import { escapeHtml, padNumber, renderIcon, resolveAssetUrl } from '../utils/dom';

function renderTag(tag: WikiTag): string {
  const variantClass = tag.variant && tag.variant !== 'default' ? ` ${tag.variant}` : '';
  return `<span class="tag${variantClass}">${escapeHtml(tag.label)}</span>`;
}

function renderIntro(paragraphs: string[]): string {
  const body = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
  return `<div class="intro-block">${body}</div>`;
}

function renderCallout(callout: CalloutBlock): string {
  const lead = callout.lead ? `<strong>${escapeHtml(callout.lead)}</strong>` : '';
  return `<div class="callout">
    <span class="callout-icon">${renderIcon(callout.icon)}</span>
    <span class="callout-text">${lead}${escapeHtml(callout.text)}</span>
  </div>`;
}

function renderInfoTable(rows: InfoFactRow[]): string {
  const rowsHtml = rows
    .map((row) => {
      const valueHtml = row.emphasis
        ? `<em>${escapeHtml(row.emphasis)}</em>${escapeHtml(row.value)}`
        : escapeHtml(row.value);
      return `<tr><td>${escapeHtml(row.label)}</td><td>${valueHtml}</td></tr>`;
    })
    .join('');

  return `<table class="info-table"><tbody>${rowsHtml}</tbody></table>`;
}

function renderTimeline(entries: TimelineEntry[]): string {
  const itemsHtml = entries
    .map(
      (entry, index) => `<div class="timeline-item" style="--d:${index}">
        <div class="timeline-year">${escapeHtml(entry.year)}</div>
        <div class="timeline-text"><strong>${escapeHtml(entry.heading)}</strong> ${escapeHtml(entry.description)}</div>
      </div>`,
    )
    .join('');

  return `<div class="timeline">${itemsHtml}</div>`;
}

function renderCards(layout: 'grid' | 'two-col', cards: WikiCard[]): string {
  const containerClass = layout === 'two-col' ? 'two-col' : 'cards-grid';
  const cardsHtml = cards
    .map((card, index) => {
      const cardClass = card.wip ? 'card wip-card' : 'card';
      const tagsHtml = card.tags.map(renderTag).join('');
      return `<div class="${cardClass}" style="--d:${index}">
        <div class="card-icon">${renderIcon(card.icon)}</div>
        <div class="card-title">${escapeHtml(card.title)}</div>
        <div class="card-desc">${escapeHtml(card.description)}</div>
        <div class="card-tags">${tagsHtml}</div>
      </div>`;
    })
    .join('');

  return `<div class="${containerClass}">${cardsHtml}</div>`;
}

function renderEmpty(empty: EmptyBlock): string {
  const cls = empty.spaced ? 'empty empty--spaced' : 'empty';
  return `<div class="${cls}">${renderIcon(empty.icon ?? 'pen-line')}<span>${escapeHtml(empty.text)}</span></div>`;
}

export function renderCharacterPhoto(character: CharacterProfile): string {
  if (character.photo) {
    const src = escapeHtml(resolveAssetUrl(character.photo));
    const alt = escapeHtml(character.photoAlt ?? character.name);
    return `<div class="char-photo"><img src="${src}" alt="${alt}" loading="lazy"></div>`;
  }
  return `<div class="char-photo">${renderIcon('user-round', 'ph')}<span>Photo</span></div>`;
}

function renderCharacterGrid(groupId: string): string {
  const members = getCharactersByParent(groupId);
  const cardsHtml = members
    .map((char, index) => {
      const tagsHtml = char.tags.map(renderTag).join('');
      return `<article class="char-card" style="--d:${index}">
        ${renderCharacterPhoto(char)}
        <div class="char-body">
          <span class="char-no">${escapeHtml(char.number)}</span>
          <h3 class="char-name">${escapeHtml(char.name)}</h3>
          <div class="char-tags">${tagsHtml}</div>
          <p>${escapeHtml(char.summary)}</p>
          <a class="char-btn" href="#${escapeHtml(char.id)}" data-profile="${escapeHtml(char.id)}">View full profile${renderIcon('arrow-right')}</a>
        </div>
      </article>`;
    })
    .join('');

  return `<div class="char-grid">${cardsHtml}</div>`;
}

function renderBlock(block: SectionBlock): string {
  switch (block.type) {
    case 'intro':
      return renderIntro(block.paragraphs);
    case 'callout':
      return renderCallout(block.callout);
    case 'info-table':
      return renderInfoTable(block.rows);
    case 'timeline':
      return renderTimeline(block.entries);
    case 'cards':
      return renderCards(block.layout, block.cards);
    case 'empty':
      return renderEmpty(block.empty);
    case 'character-grid':
      return renderCharacterGrid(block.groupId);
  }
}

export function renderAllSections(sections: IndexedSection[]): string {
  return sections
    .map(({ index, groupLabel, section }) => {
      const blocksHtml = section.blocks.map(renderBlock).join('\n');

      if (section.isOverview) {
        return `<section class="section" id="about" aria-label="About University College London">
${blocksHtml}
</section>`;
      }

      const wipBadge = section.wip
        ? `<span class="wip-badge">${renderIcon('clock')}WIP</span>`
        : '';

      return `<section class="section" id="${escapeHtml(section.id)}">
  <div class="section-header">
    <div class="folio" aria-hidden="true"><b>${padNumber(index + 1)}</b><span>—</span><span>${escapeHtml(groupLabel)}</span></div>
    <span class="section-icon">${renderIcon(section.icon)}</span>
    <h2 class="section-title">${escapeHtml(section.title)}</h2>
    ${wipBadge}
  </div>
${blocksHtml}
</section>`;
    })
    .join('\n\n');
}
