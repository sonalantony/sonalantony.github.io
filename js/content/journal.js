// FIELD NOTES (archive) — add an object and it appears in date order with its own page at #/archive/<slug>.
//
// {
//   slug:    'url-friendly-id'
//   date:    'YYYY-MM-DD'
//   type:    one of TYPES below
//   title:   'Entry title'
//   excerpt: 'one or two sentences, shown in the list'
//   body:    ['paragraph', { h: 'Subheading' }, { quote: '…' }, { list: ['a', 'b'] }]
//   sample:  true     // shows a "SAMPLE" tag — delete this line once the entry is real
// }

export const TYPES = [
  'Lesson',
  'Reflection',
  'Experiment',
  'Skill',
  'Milestone',
  'Failure',
  'Challenge',
  'Idea',
  'Reading & Courses',
];

export const entries = [
  {
    slug: 'why-this-site-exists',
    date: '2026-12-13',
    type: 'Reflection',
    title: 'Why this site exists',
    excerpt: 'Not a finished story. A record of the process of building one.',
    body: [
      'Most portfolios show the result and hide the work. This one is meant to do the opposite.',
      'I want a place to keep what I learn, what I try, what breaks, and what I change my mind about, so that the process is visible and not only the outcome.',
      { quote: 'Not yet. Still becoming.' },
      'If you are reading this early, most of the pages are still being filled in. That is intentional. It will grow as the work does.',
    ],
  },
  {
    slug: 'sample-lesson',
    date: '2026-11-02',
    type: 'Lesson',
    title: 'Sample: something I learned the hard way',
    excerpt: 'Template entry. Use it for a specific lesson, the situation that taught it, and what changed afterwards.',
    body: [
      'This is a sample entry. Replace it with a real lesson: what happened, what you expected, what actually happened, and what you do differently now.',
      { list: ['The situation', 'The mistake', 'The fix', 'The habit it created'] },
    ],
    sample: true,
  },
  {
    slug: 'sample-failure',
    date: '2026-10-14',
    type: 'Failure',
    title: 'Sample: a project that did not work',
    excerpt: 'Template entry. Failures documented plainly are more useful than successes explained smoothly.',
    body: ['Sample entry. Describe what you were trying to do, where it fell apart, and what you would try next.'],
    sample: true,
  },
  {
    slug: 'sample-experiment-log',
    date: '2026-09-20',
    type: 'Experiment',
    title: 'Sample: a technical experiment log',
    excerpt: 'Template entry for a small experiment: hypothesis, setup, result, next step.',
    body: ['Sample entry. Keep experiment notes short and honest. A negative result is still a result.'],
    sample: true,
  },
  {
    slug: 'sample-reading',
    date: '2026-08-05',
    type: 'Reading & Courses',
    title: 'Sample: a book, course or certification',
    excerpt: 'Template entry for what you studied and what actually stuck.',
    body: ['Sample entry. What did you read or complete, what was useful, and what would you skip?'],
    sample: true,
  },
];
