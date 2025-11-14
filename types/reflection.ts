export interface ReflectionModule {
  id: string;
  title: string;
  prompts: ReflectionPrompt[];
}

export interface ReflectionPrompt {
  id: string;
  label: string;
  value: string;
}

export interface ReflectionData {
  [moduleId: string]: {
    [promptId: string]: string;
  };
}

export const MODULES: ReflectionModule[] = [
  {
    id: 'partner1-2025',
    title: 'Partner 1. This year.',
    prompts: [
      { id: 'career', label: 'Career', value: '' },
      { id: 'people-time', label: 'People you spent the most time with', value: '' },
      { id: 'people-missed', label: 'People you missed', value: '' },
      { id: 'discoveries', label: 'Personal discoveries and observations', value: '' },
      { id: 'health-sports', label: 'Health and sports', value: '' },
      { id: 'hobbies', label: 'Hobbies and interests', value: '' },
      { id: 'habbits', label: 'Habbits', value: '' },
    ],
  },
  {
    id: 'partner2-2025',
    title: 'Partner 2. This year.',
    prompts: [
      { id: 'career', label: 'Career', value: '' },
      { id: 'people-time', label: 'People you spent the most time with', value: '' },
      { id: 'people-missed', label: 'People you missed', value: '' },
      { id: 'discoveries', label: 'Personal discoveries and observations', value: '' },
      { id: 'health-sports', label: 'Health and sports', value: '' },
      { id: 'hobbies', label: 'Hobbies and interests', value: '' },
      { id: 'habbits', label: 'Habbits', value: '' },
    ],
  },
  {
    id: 'together-2025',
    title: 'Together. This year.',
    prompts: [
      { id: 'shared-experiences', label: 'Shared experiences', value: '' },
      { id: 'favorite-moments', label: 'Favorite moments', value: '' },
      { id: 'challenges', label: 'Challenges we faced', value: '' },
      { id: 'growth', label: 'How we grew together', value: '' },
      { id: 'future-plans', label: 'Plans for the future', value: '' },
    ],
  },
  {
    id: 'partner1-2026',
    title: 'Partner 1. 2026 year.',
    prompts: [
      { id: 'career', label: 'Career', value: '' },
      { id: 'people-time', label: 'People you spent the most time with', value: '' },
      { id: 'people-missed', label: 'People you missed', value: '' },
      { id: 'discoveries', label: 'Personal discoveries and observations', value: '' },
      { id: 'health-sports', label: 'Health and sports', value: '' },
    ],
  },
  {
    id: 'partner2-2026',
    title: 'Partner 2. 2026 year.',
    prompts: [
      { id: 'career', label: 'Career', value: '' },
      { id: 'people-time', label: 'People you spent the most time with', value: '' },
      { id: 'people-missed', label: 'People you missed', value: '' },
      { id: 'discoveries', label: 'Personal discoveries and observations', value: '' },
      { id: 'health-sports', label: 'Health and sports', value: '' },
    ],
  },
  {
    id: 'together-2026',
    title: 'Together. 2026 year.',
    prompts: [
      { id: 'shared-experiences', label: 'Shared experiences', value: '' },
      { id: 'favorite-moments', label: 'Favorite moments', value: '' },
      { id: 'challenges', label: 'Challenges we faced', value: '' },
      { id: 'growth', label: 'How we grew together', value: '' },
    ],
  },
];
