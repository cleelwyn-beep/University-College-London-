/**
 * Icon identifiers corresponding to <symbol id="i-<name>"> in IconSprite.ts.
 */
export type IconName =
  | 'info'
  | 'history'
  | 'clipboard-list'
  | 'graduation-cap'
  | 'building-2'
  | 'library'
  | 'landmark'
  | 'users'
  | 'trophy'
  | 'utensils'
  | 'house'
  | 'user-round'
  | 'scroll-text'
  | 'clock'
  | 'menu'
  | 'x'
  | 'sun'
  | 'moon'
  | 'arrow-left'
  | 'arrow-right'
  | 'map-pin'
  | 'flask'
  | 'dna'
  | 'scale'
  | 'stethoscope'
  | 'chart'
  | 'ruler'
  | 'calculator'
  | 'leaf'
  | 'book-open'
  | 'skull'
  | 'coffee'
  | 'activity'
  | 'waves'
  | 'message'
  | 'film'
  | 'music'
  | 'pen-line'
  | 'crown'
  | 'plus'
  | 'search'
  | 'flame'
  | 'chevron-down'
  | 'arrow-up-right'
  | 'link'
  | 'copy'
  | 'check';

export type TagVariant = 'default' | 'accent' | 'gold' | 'wip';

export interface WikiTag {
  label: string;
  variant?: TagVariant;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface CalloutBlock {
  icon: IconName;
  lead?: string;
  text: string;
}

export interface InfoFactRow {
  label: string;
  /** Optional italicised prefix (e.g., Latin motto) rendered inside <em> */
  emphasis?: string;
  value: string;
}

export interface TimelineEntry {
  year: string;
  heading: string;
  description: string;
}

export interface WikiCard {
  icon: IconName;
  title: string;
  description: string;
  tags: WikiTag[];
  wip?: boolean;
}

export interface EmptyBlock {
  icon?: IconName;
  text: string;
  spaced?: boolean;
}

export type SectionBlock =
  | { type: 'intro'; paragraphs: string[] }
  | { type: 'callout'; callout: CalloutBlock }
  | { type: 'info-table'; rows: InfoFactRow[] }
  | { type: 'timeline'; entries: TimelineEntry[] }
  | { type: 'cards'; layout: 'grid' | 'two-col'; cards: WikiCard[] }
  | { type: 'empty'; empty: EmptyBlock }
  | { type: 'character-grid'; groupId: string };

export interface WikiSection {
  /** URL hash id (e.g. "overview", "history", "characters") */
  id: string;
  /** Sidebar navigation label */
  navLabel: string;
  /** Main heading rendered in the section header (omitted for "overview" hero view) */
  title: string;
  icon: IconName;
  /** Single source of truth for both sidebar wip-dot and section header wip-badge */
  wip?: boolean;
  /** If true, renders the hero banner + overview intro section instead of a standard section header */
  isOverview?: boolean;
  /** Content blocks rendered in order inside this section */
  blocks: SectionBlock[];
}

export interface NavGroup {
  id: string;
  label: string;
  sections: WikiSection[];
}

export interface CharacterNpc {
  name: string;
  role: string;
  description: string;
}

export interface CharacterLink {
  label: string;
  /** Replace '#' with a full https:// URL when published */
  url: string;
}

export interface CharacterProfile {
  /** URL hash id (e.g. "profile-1") */
  id: string;
  /** Parent cast section id (e.g. "characters") */
  parentId: string;
  /** Display catalogue number (e.g. "No. 01") */
  number: string;
  name: string;
  /** Relative path under public/ (e.g. "portraits/elena.jpg"), or omit to display the archival placeholder */
  photo?: string;
  photoAlt?: string;
  tags: WikiTag[];
  /** Short blurb shown on the character card */
  summary: string;
  /** Longer bio shown in the profile header */
  bio: string;
  /** Paragraphs in the Personality accordion */
  personality: string[];
  /** Switchable opening messages in the Opening Message accordion */
  openingMessages: string[];
  /** Associated NPCs in the NPCs accordion */
  npcs: CharacterNpc[];
  /** External character links (JanitorAI, Chub, etc.) */
  links: CharacterLink[];
}

export interface SiteConfig {
  documentTitle: string;
  titleSuffix: string;
  monogram: string;
  emblem: string;
  universityName: string;
  fictionTag: string;
  hero: {
    metaLocation: string;
    romanStamp: string;
    watermarkYear: string;
    titlePrimary: string;
    titleAccent: string;
    tagline: string;
    stats: HeroStat[];
  };
}
