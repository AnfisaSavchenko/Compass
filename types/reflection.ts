export interface ReflectionModule {
  id: string;
  title: string;
  prompts: ReflectionPrompt[];
}

export interface ReflectionPrompt {
  id: string;
  label: string;
  value: string;
  heading?: string;
  subheading?: string;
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
      { id: 'intro', label: 'What was this year about for you and your relationship? Answer together.', value: '' },
      { id: 'rituals', label: 'Rituals', value: '' },
      { id: 'sex', label: 'Sex', value: '' },
      { id: 'conflicts', label: 'Conflicts', value: '' },
      { id: 'shared-decisions', label: 'Shared decisions', value: '' },
      { id: 'trips-activities', label: 'Trips and activities', value: '' },
      { id: 'holidays-events', label: 'Holidays and important events', value: '' },
      { id: 'new-jokes', label: 'New jokes only the two of you understand', value: '' },
      { id: 'gifts', label: 'Gifts you gave each other', value: '' },
      { id: 'new-things', label: 'New things, purchases', value: '' },
      {
        id: 'unusual-places',
        label: 'Unusual places where we had sex',
        value: '',
        heading: 'This year. You and your sexuality.',
        subheading: 'Fill this out together.'
      },
      { id: 'something-new', label: 'Something new we tried', value: '' },
      { id: 'most-often', label: 'What we did most often — and enjoyed', value: '' },
      { id: 'silly-moment', label: 'A silly moment', value: '' },
      { id: 'missing', label: 'What was missing in our sex life', value: '' },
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
