export const PERSONAL = {
  name: 'ANIL LOLVADIYA',
  shortName: 'Anil Lolvadiya',
  title: 'ASPIRING UI/UX DESIGNER | VISUAL DESIGNER | MOTION GRAPHICS',
  location: 'Ahmedabad, Gujarat, India',
  email: 'alolvadiya@gmail.com',
  phone: '+91 9558525311',
  linkedin: 'https://www.linkedin.com/in/anil-thakor-lolvadiya/',
  github: 'https://github.com/AThakoR69',
  status: 'OPEN TO UI/UX DESIGN INTERNSHIPS',
  headlineLine1: 'Designing Digital Experiences.',
  headlineLine2: 'Creating Visual Stories.',
  supportingText:
    "I'm an aspiring UI/UX Designer with a creative background in visual design, motion graphics, and technology. I enjoy transforming ideas into meaningful digital experiences.",
};

export const NAV_ITEMS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'skills', label: 'SKILLS', href: '#skills' },
  { id: 'tools', label: 'TOOLS', href: '#tools' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'education', label: 'EDUCATION', href: '#education' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export const ABOUT_DATA = {
  eyebrow: '01 — ABOUT ME',
  heading: 'BEHIND THE DESIGN',
  paragraphs: [
    "I'm Anil Lolvadiya, an M.Sc. Information Technology student from Ahmedabad, Gujarat, with a passion for UI/UX design, visual creativity, and digital experiences.",
    'My journey combines technology and creativity. With a background in computer applications, web development, graphic design, video editing, and motion graphics, I enjoy exploring how design and technology work together.',
    "I'm currently developing my UI/UX design skills using Figma and continuously learning new tools and techniques to create intuitive, accessible, and visually engaging experiences.",
  ],
  highlights: [
    {
      id: 'location',
      label: 'LOCATION',
      value: 'Based in Ahmedabad, India.',
      icon: 'pin',
    },
    {
      id: 'academic',
      label: 'EDUCATION',
      value: 'M.Sc. IT Student.',
      icon: 'academic',
    },
    {
      id: 'focus',
      label: 'DISCIPLINE',
      value: 'Aspiring UI/UX Designer.',
      icon: 'compass',
    },
    {
      id: 'availability',
      label: 'AVAILABILITY',
      value: 'Open to Internship Opportunities.',
      icon: 'spark',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'uiux',
    index: '01',
    group: 'design',
    title: 'UI/UX DESIGN',
    subtitle: 'Design systems, flows & interactive interfaces',
    featured: true,
    skills: [
      'Figma',
      'Auto Layout',
      'Components',
      'Variants',
      'Variables',
      'Prototyping',
      'Typography',
      'UI Design Fundamentals',
    ],
  },
  {
    id: 'visual',
    index: '02',
    group: 'design',
    title: 'VISUAL DESIGN',
    subtitle: 'Clarity, hierarchy & visual communication',
    featured: false,
    skills: [
      'Graphic Design',
      'Visual Communication',
      'Layout Design',
      'Creative Design',
    ],
  },
  {
    id: 'motion',
    index: '03',
    group: 'motion',
    title: 'VIDEO EDITING & MOTION GRAPHICS',
    subtitle: 'Dynamic pacing & story-driven motion',
    featured: false,
    skills: ['Video Editing', 'Motion Graphics', 'Visual Storytelling'],
  },
  {
    id: 'web',
    index: '04',
    group: 'tech',
    title: 'WEB DEVELOPMENT',
    subtitle: 'Publishing & responsive web sites',
    featured: false,
    skills: ['WordPress'],
  },
  {
    id: 'programming',
    index: '05',
    group: 'tech',
    title: 'PROGRAMMING',
    subtitle: 'Logic, scripting & web applications',
    featured: false,
    skills: ['Python'],
  },
];

export const CREATIVE_TOOLS = [
  {
    id: 'figma',
    name: 'Figma',
    category: 'UI/UX & Prototyping',
    accent: '#A259FF',
    glow: 'rgba(162, 89, 255, 0.24)',
  },
  {
    id: 'illustrator',
    name: 'Adobe Illustrator',
    category: 'Vector & Graphic Design',
    accent: '#FF9A00',
    glow: 'rgba(255, 154, 0, 0.22)',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Visual Content & Layouts',
    accent: '#00C4CC',
    glow: 'rgba(0, 196, 204, 0.22)',
  },
  {
    id: 'after-effects',
    name: 'Adobe After Effects',
    category: 'Motion Graphics & VFX',
    accent: '#9999FF',
    glow: 'rgba(153, 153, 255, 0.24)',
  },
  {
    id: 'premiere-pro',
    name: 'Adobe Premiere Pro',
    category: 'Video Editing & Storytelling',
    accent: '#EA77FF',
    glow: 'rgba(234, 119, 255, 0.22)',
  },
  {
    id: 'blender',
    name: 'Blender',
    category: '3D Modeling & Visuals',
    accent: '#F5792A',
    glow: 'rgba(245, 121, 42, 0.22)',
  },
];

export const CREATIVE_PILLARS = [
  {
    index: '01',
    title: 'Graphic Design',
    tag: 'COMPOSITION & IDENTITY',
    description:
      'Building clean visual layouts with strong typography, balanced hierarchy, and intentional color relationships that communicate clearly at a glance.',
  },
  {
    index: '02',
    title: 'Video Editing',
    tag: 'RHYTHM & PACING',
    description:
      'Shaping raw footage into cohesive visual narratives through precise cuts, structured sequencing, and engaging viewer pacing.',
  },
  {
    index: '03',
    title: 'Motion Graphics',
    tag: 'DYNAMIC EXPRESSION',
    description:
      'Bringing static ideas to life with purposeful movement, smooth transitions, and animated visuals that guide attention naturally.',
  },
  {
    index: '04',
    title: 'Visual Storytelling',
    tag: 'CONCEPT & EMOTION',
    description:
      'Connecting visuals, typography, and motion so every frame and interface screen tells a clear, memorable, and human-centered story.',
  },
  {
    index: '05',
    title: 'Creative Problem Solving',
    tag: 'DESIGN & TECHNOLOGY',
    description:
      'Combining a technical IT background with creative thinking to break down complex challenges into simple, intuitive digital solutions.',
  },
];

export const FEATURED_PROJECT = {
  id: 'travelsathi',
  index: '01',
  badge: 'FEATURED PROJECT',
  name: 'TravelSathi',
  category: 'District-Centric Tourism Web Application',
  technology: ['Python', 'Web Development'],
  liveUrl: 'https://travelsathi-vbxi.onrender.com/',
  description:
    'TravelSathi is a scalable, district-centric tourism web application that helps users discover top-rated travel destinations. It provides detailed location insights, interactive map navigation, and direct redirection to official ticket booking portals, ensuring a seamless and authentic travel planning experience.',
  features: [
    'Discover top-rated travel destinations.',
    'Detailed location and destination information.',
    'Interactive map navigation.',
    'Direct redirection to official ticket booking portals.',
    'District-centric tourism discovery.',
  ],
};

export const EDUCATION_TIMELINE = [
  {
    id: 'msc-it',
    period: '2025–2027 (Expected)',
    degree: 'M.Sc. Information Technology',
    institution: 'Gujarat Vidyapith, Ahmedabad',
    note: 'Currently in Final Semester.',
    current: true,
  },
  {
    id: 'bca',
    period: 'Completed: 2025.',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Smt B.K.MEHTA (IT CENTRE) BCA College, Palanpur',
    note: null,
    current: false,
  },
  {
    id: 'iti-copa',
    period: 'Completed: 2022.',
    degree: 'ITI – Computer Operator and Programming Assistant (COPA)',
    institution: 'ITI, Palanpur',
    note: null,
    current: false,
  },
];

export const CERTIFICATIONS = [
  {
    id: 'wordpress',
    title: 'WordPress Certification.',
  },
];
