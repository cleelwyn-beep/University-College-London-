import type { CharacterProfile } from '../types/wiki';

/**
 * Character roster & full profile records.
 *
 * How to add a portrait:
 * 1. Place the image file in `public/portraits/` (e.g. `public/portraits/member-01.jpg`).
 * 2. Set `photo: 'portraits/member-01.jpg'` on the character entry below.
 *
 * How to add a character:
 * - Append a new object to `CHARACTERS` with a unique `id` (e.g. "profile-4") and
 *   matching `parentId` (e.g. "characters"). Both the Cast card and full profile
 *   page are generated automatically.
 */
export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'profile-1',
    parentId: 'characters',
    number: 'No. 01',
    name: 'Character Name',
    tags: [
      { label: 'Position', variant: 'accent' },
      { label: 'Year', variant: 'accent' },
      { label: 'Phoenixes', variant: 'accent' },
    ],
    summary:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    personality: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    ],
    openingMessages: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    ],
    npcs: [
      {
        name: 'NPC Name',
        role: 'Role',
        description:
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      },
      {
        name: 'NPC Name',
        role: 'Role',
        description:
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      },
    ],
    links: [
      { label: 'JanitorAI', url: '#' },
      { label: 'Chub', url: '#' },
    ],
  },
  {
    id: 'profile-2',
    parentId: 'characters',
    number: 'No. 02',
    name: 'Character Name',
    tags: [
      { label: 'Position', variant: 'accent' },
      { label: 'Year', variant: 'accent' },
      { label: 'Phoenixes', variant: 'accent' },
    ],
    summary:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    personality: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    ],
    openingMessages: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    ],
    npcs: [
      {
        name: 'NPC Name',
        role: 'Role',
        description:
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      },
      {
        name: 'NPC Name',
        role: 'Role',
        description:
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      },
    ],
    links: [
      { label: 'JanitorAI', url: '#' },
      { label: 'Chub', url: '#' },
    ],
  },
  {
    id: 'profile-3',
    parentId: 'characters',
    number: 'No. 03',
    name: 'Character Name',
    tags: [
      { label: 'Position', variant: 'accent' },
      { label: 'Year', variant: 'accent' },
      { label: 'Phoenixes', variant: 'accent' },
    ],
    summary:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    personality: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    ],
    openingMessages: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    ],
    npcs: [
      {
        name: 'NPC Name',
        role: 'Role',
        description:
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      },
      {
        name: 'NPC Name',
        role: 'Role',
        description:
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      },
    ],
    links: [
      { label: 'JanitorAI', url: '#' },
      { label: 'Chub', url: '#' },
    ],
  },
];

export const CHARACTER_BY_ID: ReadonlyMap<string, CharacterProfile> = new Map(
  CHARACTERS.map((character) => [character.id, character]),
);

export function getCharactersByParent(parentId: string): CharacterProfile[] {
  return CHARACTERS.filter((character) => character.parentId === parentId);
}
