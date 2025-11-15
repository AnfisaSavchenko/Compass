export interface ReflectionPrompt {
  id: string;
  label: string;
  value: string;
}

export interface ReflectionSection {
  id: string;
  title: string;
  prompts: ReflectionPrompt[];
  introText?: string;
}

export interface ReflectionModule {
  id: string;
  title: string;
  sections?: ReflectionSection[];
  prompts?: ReflectionPrompt[];
  introText?: string;
}

export interface ReflectionData {
  [moduleId: string]: {
    [promptId: string]: string;
  };
}

export const MODULES: ReflectionModule[] = [
  {
    id: 'partner1-2025',
    title: '{partner1}. This year.',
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
    title: '{partner2}. This year.',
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
    sections: [
      {
        id: 'theme',
        title: 'The Year\'s Theme',
        prompts: [
          { id: 'intro', label: 'What was this year about for you and your relationship? Answer together.', value: '' },
        ],
      },
      {
        id: 'reflections',
        title: 'Reflections',
        prompts: [
          { id: 'rituals', label: 'Rituals', value: '' },
          { id: 'sex', label: 'Sex', value: '' },
          { id: 'conflicts', label: 'Conflicts', value: '' },
          { id: 'shared-decisions', label: 'Shared decisions', value: '' },
          { id: 'trips-activities', label: 'Trips and activities', value: '' },
          { id: 'holidays-events', label: 'Holidays and important events', value: '' },
          { id: 'new-jokes', label: 'New jokes only the two of you understand', value: '' },
          { id: 'gifts', label: 'Gifts you gave each other', value: '' },
          { id: 'new-things', label: 'New things, purchases', value: '' },
        ],
      },
      {
        id: 'sexuality',
        title: 'You and your sexuality',
        introText: 'Fill this out together.',
        prompts: [
          { id: 'unusual-places', label: 'Unusual places where we had sex', value: '' },
          { id: 'something-new', label: 'Something new we tried', value: '' },
          { id: 'most-often', label: 'What we did most often — and enjoyed', value: '' },
          { id: 'silly-moment', label: 'A silly moment', value: '' },
          { id: 'missing', label: 'What was missing in our sex life', value: '' },
        ],
      },
    ],
  },
  {
    id: 'partner1-2026',
    title: '{partner1}. 2026 year.',
    sections: [
      {
        id: 'goals',
        title: 'Goals',
        prompts: [
          { id: 'career', label: 'Career', value: '' },
          { id: 'people-time', label: 'People I want to spend more time with', value: '' },
          { id: 'people-connect', label: 'People I want to reconnect with', value: '' },
          { id: 'personal-growth', label: 'Personal growth and learning', value: '' },
          { id: 'health-sports', label: 'Health and sports', value: '' },
          { id: 'hobbies', label: 'Hobbies and interests', value: '' },
        ],
      },
      {
        id: 'support',
        title: 'Hard things and support',
        introText: 'Fill this out separately and share your answers afterward.',
        prompts: [
          { id: 'hardest-thing', label: 'I expect the hardest thing next year will be…', value: '' },
          { id: 'fears', label: 'My fears for the coming year…', value: '' },
          { id: 'support', label: 'You can support me by…', value: '' },
          { id: 'cope', label: 'It will help me cope if…', value: '' },
        ],
      },
    ],
  },
  {
    id: 'partner2-2026',
    title: '{partner2}. 2026 year.',
    sections: [
      {
        id: 'goals',
        title: 'Goals',
        prompts: [
          { id: 'career', label: 'Career', value: '' },
          { id: 'people-time', label: 'People I want to spend more time with', value: '' },
          { id: 'people-connect', label: 'People I want to reconnect with', value: '' },
          { id: 'personal-growth', label: 'Personal growth and learning', value: '' },
          { id: 'health-sports', label: 'Health and sports', value: '' },
          { id: 'hobbies', label: 'Hobbies and interests', value: '' },
        ],
      },
      {
        id: 'support',
        title: 'Hard things and support',
        introText: 'Fill this out separately and share your answers afterward.',
        prompts: [
          { id: 'hardest-thing', label: 'I expect the hardest thing next year will be…', value: '' },
          { id: 'fears', label: 'My fears for the coming year…', value: '' },
          { id: 'support', label: 'You can support me by…', value: '' },
          { id: 'cope', label: 'It will help me cope if…', value: '' },
        ],
      },
    ],
  },
  {
    id: 'together-2026',
    title: 'Together. 2026 year.',
    sections: [
      {
        id: 'what-if',
        title: 'What if.',
        prompts: [
          { id: 'shared-experiences', label: 'What if we could create one unforgettable shared experience this year?', value: '' },
          { id: 'dream-trip', label: 'What if we could go anywhere together—where would we go?', value: '' },
          { id: 'time-together', label: 'What if we had unlimited time together—how would we spend it?', value: '' },
        ],
      },
      {
        id: 'sexuality',
        title: 'You and your sexuality.',
        introText: 'Take time to reflect on your intimate connection. Fill this out together with honesty and care.',
        prompts: [
          { id: 'try-new', label: 'Something new we want to try together', value: '' },
          { id: 'more-of', label: 'What we want more of in our intimate life', value: '' },
          { id: 'dream-scenario', label: 'A dream scenario for us', value: '' },
          { id: 'comfort-zone', label: 'How we can make each other feel safe and desired', value: '' },
        ],
      },
      {
        id: 'triples',
        title: 'Triples.',
        introText: 'Think in threes. These simple lists will help you shape your year together.',
        prompts: [
          { id: 'three-dare', label: "Three things we'll dare to try", value: '' },
          { id: 'three-support', label: 'Three people who will be our main support', value: '' },
          { id: 'three-no', label: 'Three things we\'re ready to say "no" to', value: '' },
          { id: 'three-comfort', label: 'Three things that will bring us comfort', value: '' },
          { id: 'three-places', label: "Three places we'll visit", value: '' },
          { id: 'three-treat', label: "Three ways we'll treat each other", value: '' },
          { id: 'three-morning', label: "Three things we'll do every morning", value: '' },
        ],
      },
      {
        id: 'wishes',
        title: 'Wishes to ourselves.',
        introText: 'Make promises to yourselves and each other. What will make 2026 truly yours?',
        prompts: [
          { id: 'draw-energy', label: 'We will draw energy from…', value: '' },
          { id: 'not-postpone', label: 'We will not postpone…', value: '' },
          { id: 'special-because', label: 'This year will be special for us because…', value: '' },
          { id: 'team-when', label: 'We will be a team when…', value: '' },
        ],
      },
      {
        id: 'one-word',
        title: 'One word.',
        prompts: [
          { id: 'word-2026', label: 'If you could describe your 2026 together in one word, what would it be?', value: '' },
        ],
      },
    ],
  },
];
