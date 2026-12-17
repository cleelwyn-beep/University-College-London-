import type { SiteConfig } from '../types/wiki';

/**
 * Core identity, sidebar masthead, and #overview hero metadata.
 * Edit text here to update the university title, tagline, or headline figures.
 */
export const SITE_CONFIG: SiteConfig = {
  documentTitle: 'University College London — Fiction Wiki',
  titleSuffix: 'UCL Fiction Wiki',
  monogram: 'UCL',
  emblem: 'Fiction Wiki',
  universityName: 'University College London',
  fictionTag: 'worldbuilding',
  hero: {
    metaLocation: 'Bloomsbury, London · Est. 1826',
    romanStamp: 'MDCCCXXVI',
    watermarkYear: '1826',
    titlePrimary: 'University College',
    titleAccent: 'London',
    tagline:
      'Where ambition meets tradition, and the brightest minds discover that keeping up is a different kind of battle entirely.',
    stats: [
      { value: '1826', label: 'Founded' },
      { value: '~42k', label: 'Students' },
      { value: '11', label: 'Faculties' },
      { value: '#3', label: 'UK Ranking (QS 2024)' },
    ],
  },
};
