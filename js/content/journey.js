// CAREER JOURNEY — one object per milestone. Listed in the order shown on the page.
//
// {
//   year:     'big text on the left, e.g. '2022' or '2019–23'
//   label:    'small metadata above the title'
//   title:    'position / achievement'
//   text:     'short description'
//   media:    [{ src: 'assets/photo.jpg', alt: 'what it shows', caption: 'optional' }]
//   projects: ['project-slug']     // slugs from projects.js, shown as related links
//   current:  true                 // optional — marks the present milestone
// }
//
// Years are placeholders ("20XX"). Replace them with real dates.

export const journey = [
  {
    year: '20XX',
    label: 'Education',
    title: 'B.Tech in Electronics and Communication Engineering',
    text: 'The foundation: circuits, signals, communication systems and the habit of taking things apart to see how they work.',
    media: [],
    projects: [],
  },
  {
    year: '20XX',
    label: 'Robotics & Embedded Systems',
    title: 'Early exploration',
    text: 'First serious experiments with electronics, programming, robotics and IoT. Mostly learning by building things that half-worked.',
    media: [],
    projects: ['sample-robotics-build', 'sample-embedded-node'],
  },
  {
    year: '20XX',
    label: 'Mentorship',
    title: 'Working with students',
    text: 'Developing practical STEM projects with students, and learning that explaining something well is a different skill from knowing it.',
    media: [],
    projects: ['sample-stem-kit'],
  },
  {
    year: '20XX',
    label: 'Professional experience',
    title: 'Robotics, AI and STEM education',
    text: 'Moving from personal experiments to work that other people depend on.',
    media: [],
    projects: [],
  },
  {
    year: 'Now',
    label: 'Present',
    title: 'STEM & AI Instructor',
    text: 'Teaching, building educational projects, and using the work to strengthen my own technical skills and professional experience.',
    media: [],
    projects: ['sample-ai-classifier'],
    current: true,
  },
];
