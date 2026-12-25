/**
 * Centralized portfolio data for Bittu Kumar.
 */

export const PERSONAL_INFO = {
  name: 'Bittu Kumar',
  initials: 'BK',
  role: 'Full-Stack Web Developer (MERN Stack)',
  rotatingRoles: [
    'Full-Stack Web Developer (MERN Stack)',
    'Real-Time Web & Socket.IO Engineer',
    'Backend & AWS S3 Cloud Builder',
    'DSA Problem Solver (Java)',
  ],
  location: 'Bihar, India',
  status: 'Open to Internships & Full-Stack / Backend Developer Roles',
  shortStatus: 'Open to Opportunities',
  bio: 'I am a passionate Full-Stack Developer specializing in building scalable web applications using the MERN stack, real-time communication tools, and cloud storage integrations. I also actively practice Data Structures & Algorithms in Java.',
  highlights: [
    { label: 'Core Stack', value: 'MERN + Socket.IO' },
    { label: 'Cloud & Auth', value: 'AWS S3 · JWT' },
    { label: 'DSA Focus', value: 'Java' },
  ],
};

export const EDUCATION = [
  // {
  //   id: 'iitp-masai',
  //   program: 'Software Development Engineering with Applied AI',
  //   institution: 'Vishlesan i-Hub, IIT Patna & Masai School',
  //   tag: 'Specialized Program',
  //   focus:
  //     'Hands-on training in full-stack software engineering, scalable backend architecture, and applied AI workflows.',
  // },
  {
    id: 'brabu',
    program: 'Bachelor of Computer Applications (BCA)',
    institution: 'Babasaheb Bhimrao Ambedkar Bihar University',
    tag: 'University',
    focus:
      'Academic foundation supporting continuous learning in computer science fundamentals, algorithms, and software development.',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Modern, responsive interfaces & component systems',
    iconName: 'Layout',
    accent: 'cyan',
    span: 'md:col-span-7',
    skills: [
      'React.js',
      'Vite',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Next.js',
      '@primer/react',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    subtitle: 'RESTful services, real-time rooms & secure auth',
    iconName: 'Server',
    accent: 'indigo',
    span: 'md:col-span-5',
    skills: [
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'Socket.IO',
      'REST APIs',
      'JWT & bcryptjs Authentication',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps Tools',
    subtitle: 'Storage, deployment pipelines & API testing',
    iconName: 'Cloud',
    accent: 'emerald',
    span: 'md:col-span-5',
    skills: ['AWS S3', 'Render', 'Netlify', 'Git', 'GitHub', 'Postman'],
  },
  {
    id: 'languages',
    title: 'Languages & CS Fundamentals',
    subtitle: 'Problem solving & core algorithmic foundations',
    iconName: 'Code2',
    accent: 'violet',
    span: 'md:col-span-7',
    skills: [
      'Java',
      'TypeScript',
      'Data Structures & Algorithms (DSA)',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'apna-github-clone',
    title: 'APNA-GITHUB-CLONE',
    category: 'Full-Stack',
    tagline: 'Version control platform with real-time rooms & custom CLI',
    description:
      'A full-stack GitHub clone featuring user authentication (JWT & bcryptjs), Socket.IO rooms for real-time updates, and custom CLI repository management commands (init, add, commit, push, pull, revert) backed by AWS S3.',
    techStack: [
      'React',
      'Vite',
      '@primer/react',
      'Node.js',
      'Express',
      'MongoDB',
      'Socket.IO',
      'AWS S3',
    ],
    features: [
      'Secure user authentication & session protection using JWT and bcryptjs.',
      'Real-time repository updates powered by Socket.IO rooms.',
      'Custom CLI commands: init, add, commit, push, pull, and revert.',
      'Cloud object storage integration with AWS S3 for repository commits.',
      'GitHub-inspired UI components built with @primer/react.',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/bittu-kumar8757/APNA-GITHUB-CLONE',
    isPlaceholderGithub: false,
    previewType: 'github-clone',
    statusLabel: 'Full-Stack + CLI',
  },
  {
    id: 'apna-video-call',
    title: 'Apna Video Call (Zoom Clone)',
    category: 'Real-Time',
    tagline: 'Real-time video conferencing with instant live chat',
    description:
      'A real-time video conferencing web application with mobile-responsive video layouts and instant live chat functionality.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Socket.IO'],
    features: [
      'Real-time peer meeting rooms with instant Socket.IO signaling.',
      'Mobile-responsive multi-participant video grid layout.',
      'Built-in live chat alongside active video calls.',
      'Deployed live on Render with MongoDB & Mongoose persistence.',
    ],
    liveUrl: 'https://apna-video-call-1-cdeb.onrender.com',
    githubUrl: 'https://github.com/bittu-kumar8757/apna-video-call',
    isPlaceholderGithub: false,
    previewType: 'video-call',
    statusLabel: 'Live on Render',
  },
  {
    id: 'shree-hansa-library',
    title: 'Shree Hansa Library',
    category: 'Full-Stack',
    tagline: 'Full-stack library management web application',
    description:
      'A real-world library management web application built to streamline library operations, manage member records, and organize resources with a responsive interface across mobile and desktop devices.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Render'],
    features: [
      'Clean, responsive interface designed for both mobile and desktop users.',
      'RESTful backend APIs built with Node.js and Express.js for library operations.',
      'Structured data storage and management powered by MongoDB.',
      'Deployed live on Render for real-world accessibility.',
    ],
    liveUrl: 'https://shree-hansa-library.onrender.com/',
    githubUrl: 'https://github.com/bittu-kumar8757/shree-hansa-library',
    isPlaceholderGithub: false,
    previewType: 'library',
    statusLabel: 'Live on Render',
  },
];

export const SOCIAL_LINKS = [
  {
    id: 'email',
    label: 'Email',
    display: 'bittukumar865758@gmail.com',
    href: 'mailto:bittukumar865758@gmail.com',
    iconName: 'Mail',
    isPlaceholder: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    display: 'linkedin.com/in/bittu-kumar-63929a287',
    href: 'https://www.linkedin.com/in/bittu-kumar-63929a287',
    iconName: 'Linkedin',
    isPlaceholder: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    display: 'github.com/bittu-kumar8757',
    href: 'https://github.com/bittu-kumar8757',
    iconName: 'Github',
    isPlaceholder: false,
  },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];