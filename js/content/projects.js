// PROJECTS — add an object to the array and it appears in the grid with its own page at #/work/<slug>.
//
// {
//   slug:     'url-friendly-id'
//   title:    'Project title'
//   category: one of CATEGORIES below
//   year:     '2025'
//   summary:  'one or two sentences, shown in the list'
//   role:     'optional — what you did'
//   tech:     ['Python', 'ESP32']
//   images:   [{ src: 'assets/my-project.jpg', alt: 'describe it', caption: 'optional' }]
//   body:     ['paragraph', { h: 'Subheading' }, { quote: '…' }, { list: ['a', 'b'] }]
//   links:    [{ label: 'Source code', href: 'https://github.com/…' }]
//   sample:   true     // shows a "SAMPLE" tag — delete this line once the entry is real
// }
//
// Images are shown in greyscale and fade into colour on hover. Without images, a
// generated monochrome pattern is used as the preview.

export const CATEGORIES = [
  'Robotics & Automation',
  'Artificial Intelligence',
  'Embedded Systems',
  'Internet of Things',
  'STEM Education',
  'Technical Experiments',
  '3D Design & Printing',
];

export const projects = [
  {
    slug: 'sample-robotics-build',
    title: 'Autonomous Line Follower',
    category: 'Robotics & Automation',
    year: '20XX',
    summary: 'A small wheeled robot that follows a path using reflectance sensors. Placeholder entry — replace with a real robotics project.',
    role: 'Design, build, programming',
    tech: ['Arduino', 'C++', 'IR sensors', 'Motor drivers'],
    images: [],
    body: [
      'This is a sample entry showing how a project page is laid out. Replace this text with the real story: what the problem was, what you built, and what you would change.',
      { h: 'What went wrong' },
      'Honest notes on failed attempts are encouraged here. They are the point of this site.',
      { list: ['Sensor calibration', 'Motor tuning', 'Power supply noise'] },
    ],
    links: [],
    sample: true,
  },
  {
    slug: 'sample-ai-classifier',
    title: 'Image Classifier for the Classroom',
    category: 'Artificial Intelligence',
    year: '20XX',
    summary: 'A beginner-friendly machine learning demo built for teaching. Placeholder entry — replace with a real AI project.',
    role: 'Design, implementation, teaching material',
    tech: ['Python', 'TensorFlow / scikit-learn', 'Jupyter'],
    images: [],
    body: [
      'Sample entry. Describe the dataset, the model, the results, and how students responded when they used it.',
      { quote: 'A model is only as useful as the explanation that goes with it.' },
    ],
    links: [],
    sample: true,
  },
  {
    slug: 'sample-embedded-node',
    title: 'Sensor Node, Bare-Metal',
    category: 'Embedded Systems',
    year: '20XX',
    summary: 'Firmware written close to the hardware: timers, interrupts, serial. Placeholder entry — replace with a real embedded project.',
    role: 'Firmware, hardware bring-up',
    tech: ['Embedded C', 'STM32 / AVR', 'UART', 'I²C'],
    images: [],
    body: ['Sample entry. Write about the constraints, the debugging, and what the datasheet did not tell you.'],
    links: [],
    sample: true,
  },
  {
    slug: 'sample-iot-monitor',
    title: 'Room Monitor',
    category: 'Internet of Things',
    year: '20XX',
    summary: 'A connected sensor that logs temperature and air quality to a dashboard. Placeholder entry — replace with a real IoT project.',
    role: 'Hardware, firmware, dashboard',
    tech: ['ESP32', 'MQTT', 'Python', 'Wi-Fi'],
    images: [],
    body: ['Sample entry. Describe the architecture: device, broker, storage, display.'],
    links: [],
    sample: true,
  },
  {
    slug: 'sample-stem-kit',
    title: 'Hands-On STEM Kit',
    category: 'STEM Education',
    year: '20XX',
    summary: 'A set of practical activities that take students from a blinking LED to a working robot. Placeholder entry — replace with a real educational project.',
    role: 'Curriculum design, facilitation',
    tech: ['Arduino', 'Worksheets', 'Classroom delivery'],
    images: [],
    body: ['Sample entry. What did students get stuck on? What did you change after the first session?'],
    links: [],
    sample: true,
  },
  {
    slug: 'sample-experiment',
    title: 'Notes From a Failed Prototype',
    category: 'Technical Experiments',
    year: '20XX',
    summary: 'A small experiment that did not work, written up properly. Placeholder entry — replace with a real experiment.',
    role: 'Everything',
    tech: ['Whatever was on the desk'],
    images: [],
    body: ['Sample entry. Experiments do not need to succeed to be worth documenting.'],
    links: [],
    sample: true,
  },
  {
    slug: 'sample-3d-print',
    title: 'Parametric Enclosure',
    category: '3D Design & Printing',
    year: '20XX',
    summary: 'A printable housing designed around a circuit board. Placeholder entry — replace with a real 3D design project.',
    role: 'CAD, printing, iteration',
    tech: ['CAD', 'FDM printing', 'PLA / PETG'],
    images: [],
    body: ['Sample entry. Show the iterations — the first print is rarely the final one.'],
    links: [],
    sample: true,
  },
];
