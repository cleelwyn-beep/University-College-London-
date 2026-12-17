import type { NavGroup, WikiSection } from '../types/wiki';

/**
 * Archive navigation groups and sections in reading order.
 *
 * How to edit:
 * - Add a new section object inside any group's `sections` array to automatically
 *   add it to the sidebar (with archival numbering), pager, search index, and router.
 * - Toggle `wip: true` on any section to display both the sidebar WIP dot and the
 *   section header WIP badge in sync.
 */
export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'group-overview',
    label: 'Overview',
    sections: [
      {
        id: 'overview',
        navLabel: 'About UCL',
        title: 'About UCL',
        icon: 'info',
        isOverview: true,
        blocks: [
          {
            type: 'intro',
            paragraphs: [
              'Nestled in the heart of Bloomsbury, London, University College London has stood for nearly two centuries — a place where ambition meets tradition, where the brightest minds come to prove themselves against the weight of history.',
              'Founded in 1826, UCL was the first university in England to open its doors regardless of religion or background. Its grand portico, its echoing halls, its libraries stacked floor to ceiling — all of it carries the quiet pressure of expectation.',
              'This is where students dream of arriving. And where, once inside, they discover that keeping up is a different kind of battle entirely.',
            ],
          },
          {
            type: 'callout',
            callout: {
              icon: 'pen-line',
              lead: "Writer's Note:",
              text: 'UCL is a real institution — but in this fiction, certain details (clubs, characters, events) are invented or altered for narrative purposes. Use this wiki as a living document.',
            },
          },
        ],
      },
      {
        id: 'history',
        navLabel: 'History',
        title: 'History & Founding',
        icon: 'history',
        blocks: [
          {
            type: 'timeline',
            entries: [
              {
                year: '1826',
                heading: 'The founding.',
                description:
                  'Established as the "University of London" by a group of reformers determined to create a secular alternative to Oxford and Cambridge. No religious tests, no class barriers. Radical for its time.',
              },
              {
                year: '1828',
                heading: 'Doors open.',
                description:
                  'The first students arrive at the Gower Street building — the grand portico already becoming iconic. Early years are financially turbulent but intellectually alive.',
              },
              {
                year: '1836',
                heading: 'Renamed UCL.',
                description:
                  'The University of London becomes a separate examining body; the institution renames itself University College London to avoid confusion.',
              },
              {
                year: '1878',
                heading: 'Women admitted.',
                description:
                  'UCL becomes the first university in England to admit women on equal terms as men — a full forty years before women could vote.',
              },
              {
                year: '1940s',
                heading: 'Wartime.',
                description:
                  'WWII disrupts campus life. Parts of UCL are evacuated to Aberystwyth and Cambridge. The Bloomsbury campus sustains bomb damage; the Wilkins Building survives intact.',
              },
              {
                year: '2000s–present',
                heading: 'Expansion.',
                description:
                  "UCL grows into one of the world's top universities, expanding into King's Cross (UCL East), Stratford, and beyond. Student population swells past 40,000.",
              },
            ],
          },
        ],
      },
      {
        id: 'facts',
        navLabel: 'Key Facts',
        title: 'Key Facts',
        icon: 'clipboard-list',
        blocks: [
          {
            type: 'info-table',
            rows: [
              { label: 'Full name', value: 'University College London' },
              { label: 'Location', value: 'Gower Street, Bloomsbury, London WC1E 6BT' },
              {
                label: 'Founded',
                value: '1826 — by Jeremy Bentham, Henry Brougham & George Birkbeck',
              },
              {
                label: 'Type',
                value: 'Public research university (member of the Russell Group)',
              },
              {
                label: 'Motto',
                emphasis: 'Cuncti adsint meritaeque expectent praemia palmae',
                value: ' — "Let all come who merit the reward of the palm"',
              },
              { label: 'Colours', value: 'Purple & gold' },
              { label: 'Student union', value: "UCL Students' Union (UCLU)" },
              {
                label: 'Notable for',
                value:
                  "First to admit women on equal terms (1878); Jeremy Bentham's preserved body on display",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'group-academic',
    label: 'Academic',
    sections: [
      {
        id: 'faculties',
        navLabel: 'Faculties',
        title: 'Faculties',
        icon: 'graduation-cap',
        wip: true,
        blocks: [
          {
            type: 'cards',
            layout: 'grid',
            cards: [
              {
                icon: 'flask',
                title: 'Engineering Sciences',
                description:
                  'Civil, mechanical, chemical, electrical. The department that smells like burnt coffee and ambition at 2am.',
                tags: [
                  { label: 'STEM' },
                  { label: 'Active', variant: 'accent' },
                ],
              },
              {
                icon: 'dna',
                title: 'Life Sciences',
                description:
                  'Biology, biochemistry, neuroscience. Famously competitive. Lab hours that blur into days.',
                tags: [
                  { label: 'STEM' },
                  { label: 'Active', variant: 'accent' },
                ],
              },
              {
                icon: 'scale',
                title: 'Laws',
                description:
                  'One of the oldest law faculties in England. Cold reading rooms, colder professors.',
                tags: [
                  { label: 'Humanities' },
                  { label: 'Active', variant: 'accent' },
                ],
              },
              {
                icon: 'book-open',
                title: 'Arts & Humanities',
                description:
                  'History, philosophy, languages. The faculty everyone underestimates until finals week.',
                tags: [
                  { label: 'Humanities' },
                  { label: 'Active', variant: 'accent' },
                ],
              },
              {
                icon: 'stethoscope',
                title: 'Medical Sciences',
                description:
                  'UCL Medical School. Five-year programme. Attrition rates nobody talks about out loud.',
                tags: [
                  { label: 'Medicine' },
                  { label: 'Active', variant: 'accent' },
                ],
              },
              {
                icon: 'chart',
                title: 'Social & Historical Sciences',
                description: 'Economics, politics, sociology, anthropology.',
                wip: true,
                tags: [
                  { label: 'Social' },
                  { label: 'WIP', variant: 'wip' },
                ],
              },
              {
                icon: 'ruler',
                title: 'Built Environment (Bartlett)',
                description:
                  'Architecture, planning, urban design. Notoriously demanding. Notoriously prestigious.',
                wip: true,
                tags: [
                  { label: 'Architecture' },
                  { label: 'WIP', variant: 'wip' },
                ],
              },
              {
                icon: 'calculator',
                title: 'Mathematical & Physical Sciences',
                description: 'Maths, physics, astronomy, statistics.',
                wip: true,
                tags: [
                  { label: 'STEM' },
                  { label: 'WIP', variant: 'wip' },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'departments',
        navLabel: 'Departments',
        title: 'Departments',
        icon: 'building-2',
        wip: true,
        blocks: [
          {
            type: 'empty',
            empty: {
              text: 'This archive entry is currently being drafted.',
            },
          },
        ],
      },
      {
        id: 'libraries',
        navLabel: 'Libraries',
        title: 'Libraries',
        icon: 'library',
        wip: true,
        blocks: [
          {
            type: 'empty',
            empty: {
              text: 'This archive entry is currently being drafted.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'group-campus',
    label: 'Campus Life',
    sections: [
      {
        id: 'spaces',
        navLabel: 'Campus Spaces',
        title: 'Campus Spaces',
        icon: 'landmark',
        blocks: [
          {
            type: 'cards',
            layout: 'grid',
            cards: [
              {
                icon: 'landmark',
                title: 'The Portico (Wilkins Building)',
                description:
                  'The iconic neoclassical front. Columns, dome, and the weight of everyone who walked through before you. Every student photographs it once. Then stops looking up.',
                tags: [
                  { label: 'Landmark', variant: 'accent' },
                  { label: 'Bloomsbury' },
                ],
              },
              {
                icon: 'library',
                title: 'Main Library (Science Library)',
                description:
                  "Five floors. The silence here is enforced by ambient pressure, not rules. Regulars have favourite seats they'd defend to the death during exam season.",
                tags: [{ label: 'Study' }, { label: 'Quiet zone' }],
              },
              {
                icon: 'leaf',
                title: 'Bloomsbury Quad',
                description:
                  "The central courtyard. Grass that's been walked on by two centuries of students. Good for lunch, worse for revising.",
                tags: [{ label: 'Outdoor' }],
              },
              {
                icon: 'skull',
                title: "Jeremy Bentham's Auto-Icon",
                description:
                  'UCL\'s strangest tradition: the preserved skeleton of its spiritual founder, dressed and seated in a cabinet in the Wilkins Building. Brought to special meetings. Counted as "present but not voting."',
                tags: [{ label: 'Lore', variant: 'accent' }],
              },
              {
                icon: 'coffee',
                title: 'The Cruciform Hub',
                description:
                  'Café, common area, social space in the Cruciform Building. Medical students haunt this place.',
                wip: true,
                tags: [
                  { label: 'Café' },
                  { label: 'WIP', variant: 'wip' },
                ],
              },
              {
                icon: 'activity',
                title: 'UCL Sports Facilities',
                description:
                  'Bloomsbury Fitness Centre + Shenley Sports Ground. Gym, pool, courts.',
                wip: true,
                tags: [
                  { label: 'Sports' },
                  { label: 'WIP', variant: 'wip' },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'clubs',
        navLabel: 'Clubs & Societies',
        title: 'Clubs & Societies',
        icon: 'users',
        wip: true,
        blocks: [
          {
            type: 'callout',
            callout: {
              icon: 'pen-line',
              text: 'UCL has 250+ active societies. The ones listed below are either real or invented for this fiction — tagged accordingly.',
            },
          },
          {
            type: 'cards',
            layout: 'grid',
            cards: [
              {
                icon: 'message',
                title: 'UCL Debate Society',
                description:
                  'One of the oldest in the country. Weekly tournaments. People join for the networking, stay for the ego.',
                tags: [{ label: 'Real' }, { label: 'Academic' }],
              },
              {
                icon: 'film',
                title: 'Film Society',
                description:
                  'Screenings every Thursday in the Darwin Lecture Theatre. Free entry with student card. The post-screening arguments last longer than the films.',
                tags: [{ label: 'Real' }, { label: 'Arts' }],
              },
              {
                icon: 'music',
                title: 'UCL Orchestra',
                description:
                  'Rehearsals in the Bloomsbury Theatre. Auditions Michaelmas term. Competitive entry.',
                tags: [{ label: 'Real' }, { label: 'Music' }],
              },
              {
                icon: 'pen-line',
                title: 'Creative Writing Circle',
                description:
                  'To be developed. Workshop format? Journal? Add details here.',
                wip: true,
                tags: [
                  { label: 'Fiction', variant: 'wip' },
                  { label: 'WIP', variant: 'wip' },
                ],
              },
              {
                icon: 'crown',
                title: '[ Add society here ]',
                description:
                  'Relevant to your characters? Add clubs that intersect with your plot.',
                wip: true,
                tags: [{ label: 'WIP', variant: 'wip' }],
              },
              {
                icon: 'plus',
                title: '[ Add society here ]',
                description: 'Placeholder for future development.',
                wip: true,
                tags: [{ label: 'WIP', variant: 'wip' }],
              },
            ],
          },
        ],
      },
      {
        id: 'sports',
        navLabel: 'Sports & Gym',
        title: 'Sports & Gym',
        icon: 'trophy',
        wip: true,
        blocks: [
          {
            type: 'cards',
            layout: 'two-col',
            cards: [
              {
                icon: 'activity',
                title: 'Bloomsbury Fitness Centre',
                description:
                  'Main on-campus gym. Open 7am–10pm. Always packed in January, half-empty by March. Located in the Student Centre building.',
                wip: true,
                tags: [
                  { label: 'Real' },
                  { label: 'Details WIP', variant: 'wip' },
                ],
              },
              {
                icon: 'waves',
                title: 'Swimming & Sports Hall',
                description:
                  'Shenley Sports Ground is off-campus (Hertfordshire). On-campus facilities more limited. Expand as needed for fiction.',
                wip: true,
                tags: [{ label: 'WIP', variant: 'wip' }],
              },
            ],
          },
          {
            type: 'empty',
            empty: {
              text: 'Sports teams, inter-university fixtures, and character involvement to be added here.',
              spaced: true,
            },
          },
        ],
      },
      {
        id: 'dining',
        navLabel: 'Dining',
        title: 'Dining & Cafés',
        icon: 'utensils',
        wip: true,
        blocks: [
          {
            type: 'empty',
            empty: {
              text: 'Add campus cafés, dining halls, and nearby Bloomsbury spots that feature in your fiction. (Ramsay Hall café? Local spots on Gower St? Add here.)',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'group-student',
    label: 'Student Life',
    sections: [
      {
        id: 'housing',
        navLabel: 'Housing',
        title: 'Student Housing',
        icon: 'house',
        wip: true,
        blocks: [
          {
            type: 'cards',
            layout: 'grid',
            cards: [
              {
                icon: 'house',
                title: 'Ramsay Hall',
                description:
                  "One of UCL's main halls of residence. Near Warren Street. Mostly first years. The social scene is intense for exactly six weeks, then fades.",
                wip: true,
                tags: [
                  { label: 'Real' },
                  { label: 'Details WIP', variant: 'wip' },
                ],
              },
              {
                icon: 'building-2',
                title: 'Private/Off-campus Housing',
                description:
                  'Most students move to Camden, Islington, or East London after first year. Add character-specific addresses here.',
                wip: true,
                tags: [{ label: 'WIP', variant: 'wip' }],
              },
            ],
          },
        ],
      },
      {
        id: 'notable',
        navLabel: 'Notable Alumni',
        title: 'Notable Alumni',
        icon: 'user-round',
        wip: true,
        blocks: [
          {
            type: 'empty',
            empty: {
              text: 'Add real alumni relevant to your fiction\'s tone (Mahatma Gandhi, Alexander Graham Bell, Coldplay\'s Chris Martin) — or invent fictional "notable alumni" that shape your world.',
            },
          },
        ],
      },
      {
        id: 'traditions',
        navLabel: 'Traditions',
        title: 'Traditions & Lore',
        icon: 'scroll-text',
        wip: true,
        blocks: [
          {
            type: 'cards',
            layout: 'grid',
            cards: [
              {
                icon: 'skull',
                title: 'The Auto-Icon',
                description:
                  "Jeremy Bentham's preserved body has been at UCL since 1850. Legend says his head (originally part of the display) was used as a football by medical students. The stories keep growing.",
                tags: [
                  { label: 'Lore', variant: 'accent' },
                  { label: 'Real' },
                ],
              },
              {
                icon: 'graduation-cap',
                title: 'Graduation on the Steps',
                description:
                  'The portico steps are where graduating students are photographed. Families travel from everywhere. The steps look exactly the same as they did in 1828.',
                tags: [{ label: 'Tradition', variant: 'accent' }],
              },
              {
                icon: 'flame',
                title: '[ Fiction-specific tradition ]',
                description:
                  'Add invented traditions or rituals that matter to your characters or plot here.',
                wip: true,
                tags: [
                  { label: 'Fiction', variant: 'wip' },
                  { label: 'WIP', variant: 'wip' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'group-cast',
    label: 'Cast',
    sections: [
      {
        id: 'characters',
        navLabel: 'Phoenixes Club',
        title: 'Phoenixes Club',
        icon: 'book-open',
        blocks: [
          {
            type: 'intro',
            paragraphs: [
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
              'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
            ],
          },
          {
            type: 'character-grid',
            groupId: 'characters',
          },
        ],
      },
      {
        id: 'tba-1',
        navLabel: 'TBA I',
        title: 'TBA I',
        icon: 'clock',
        wip: true,
        blocks: [
          {
            type: 'empty',
            empty: {
              text: 'TBA',
            },
          },
        ],
      },
      {
        id: 'tba-2',
        navLabel: 'TBA II',
        title: 'TBA II',
        icon: 'clock',
        wip: true,
        blocks: [
          {
            type: 'empty',
            empty: {
              text: 'TBA',
            },
          },
        ],
      },
    ],
  },
];

export interface IndexedSection {
  index: number;
  groupLabel: string;
  section: WikiSection;
}

/** Flat ordered list of all slides derived from NAV_GROUPS. */
export const ALL_SECTIONS: IndexedSection[] = (() => {
  const list: IndexedSection[] = [];
  let idx = 0;
  for (const group of NAV_GROUPS) {
    for (const section of group.sections) {
      list.push({ index: idx++, groupLabel: group.label, section });
    }
  }
  return list;
})();

export const SECTION_BY_ID: ReadonlyMap<string, IndexedSection> = new Map(
  ALL_SECTIONS.map((entry) => [entry.section.id, entry]),
);
