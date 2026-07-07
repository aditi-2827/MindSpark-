// ─────────────────────────────────────────────────────────────
//  MindSpark content schemas
//  These define the forms editors see in Sanity Studio.
//
//  To add a new category to a section, add it to the list below —
//  the website picks it up automatically (filters & grouping are
//  driven by the data).
// ─────────────────────────────────────────────────────────────

const GK_CATEGORIES = [
  'History', 'Geography', 'Science', 'Economy', 'Sports',
  'Awards & Honours', 'Books & Authors', 'National Symbols', 'Important Days',
];

const POLITY_CATEGORIES = [
  'The Constitution', 'Rights & Duties', 'Union Government',
  'The Judiciary', 'Elections & Democracy', 'Federalism & Local Government',
];

const MYTH_CATEGORIES = [
  'The Ramayana', 'The Mahabharata', 'Vedas & Scriptures',
  'Deities & Traditions', 'Festivals & Their Stories',
];

const QUIZ_TOPICS = ['History', 'Geography', 'Science', 'Polity', 'Mythology', 'Culture', 'Sports', 'Economy'];

// Shared shape for GK / Polity / Mythology entries
function entryType({ name, title, categories }) {
  return {
    name,
    title,
    type: 'document',
    fields: [
      {
        name: 'category',
        title: 'Category',
        type: 'string',
        options: { list: categories, layout: 'dropdown' },
        validation: (Rule) => Rule.required().error('Pick a category so the entry is grouped correctly.'),
      },
      {
        name: 'head',
        title: 'Question / Title',
        description: 'Shown on the card, e.g. “Who founded the Maurya Empire?”',
        type: 'string',
        validation: (Rule) => Rule.required().min(8).max(120),
      },
      {
        name: 'body',
        title: 'Answer / Explanation',
        description: '2–4 clear sentences. Plain language beats jargon.',
        type: 'text',
        rows: 5,
        validation: (Rule) => Rule.required().min(40),
      },
    ],
    preview: {
      select: { title: 'head', subtitle: 'category' },
    },
  };
}

const quizQuestion = {
  name: 'quizQuestion',
  title: 'Quiz Question',
  type: 'document',
  fields: [
    {
      name: 'topic',
      title: 'Topic',
      type: 'string',
      options: { list: QUIZ_TOPICS, layout: 'dropdown' },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: (Rule) => Rule.required().min(10),
    },
    { name: 'optionA', title: 'Option A', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'optionB', title: 'Option B', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'optionC', title: 'Option C', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'optionD', title: 'Option D', type: 'string', validation: (Rule) => Rule.required() },
    {
      name: 'correct',
      title: 'Correct answer',
      type: 'string',
      options: { list: ['A', 'B', 'C', 'D'], layout: 'radio', direction: 'horizontal' },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'explanation',
      title: 'Explanation (shown after answering)',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().min(20),
    },
  ],
  preview: {
    select: { title: 'question', subtitle: 'topic' },
  },
};

const spark = {
  name: 'spark',
  title: 'Spark (homepage fact)',
  type: 'document',
  fields: [
    {
      name: 'text',
      title: 'Fact',
      description: 'One punchy, verifiable sentence for the “Spark of the day” card.',
      type: 'string',
      validation: (Rule) => Rule.required().min(20).max(180),
    },
  ],
  preview: { select: { title: 'text' } },
};

export const schemaTypes = [
  entryType({ name: 'gkEntry', title: 'General Knowledge', categories: GK_CATEGORIES }),
  entryType({ name: 'polityEntry', title: 'Indian Polity', categories: POLITY_CATEGORIES }),
  entryType({ name: 'mythEntry', title: 'Mythology', categories: MYTH_CATEGORIES }),
  quizQuestion,
  spark,
];
