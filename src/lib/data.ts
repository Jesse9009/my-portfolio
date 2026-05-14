export const GITHUB_URL = 'https://github.com/Jesse9009';

export const LINKEDIN_URL = 'https://www.linkedin.com/in/jesseanderson12/';

export const PROJECTS: { name: string; desc: string; tags: string[]; thumb: string; github: string; live: string }[] = [
  // {
  //   name: 'Project One',
  //   desc: 'A placeholder for your first project. Drop in your real project name, a 1–2 sentence description, and links.',
  //   tags: ['React', 'TypeScript'],
  //   thumb: 'project screenshot',
  //   github: '#',
  //   live: '#',
  // },
  // {
  //   name: 'Project Two',
  //   desc: 'A placeholder for your second project. Describe what it does and what tech you used to build it.',
  //   tags: ['GraphQL', 'REST'],
  //   thumb: 'project screenshot',
  //   github: '#',
  //   live: '#',
  // },
  // {
  //   name: 'Project Three',
  //   desc: 'A placeholder for your third project. Highlight what makes it interesting or challenging.',
  //   tags: ['Tailwind', 'TypeScript'],
  //   thumb: 'project screenshot',
  //   github: '#',
  //   live: '#',
  // },
];

export const SKILLS = [
  {
    title: 'Frontend',
    chips: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'JavaScript',
    ],
  },
  {
    title: 'Data & APIs',
    chips: ['GraphQL', 'REST', 'Apollo Client', 'Axios', 'JSON'],
  },
  {
    title: 'Tooling',
    chips: ['Vite', 'Webpack', 'Git', 'GitHub', 'npm', 'VS Code'],
  },
];

export const ABOUT_DETAILS = [
  { label: 'Role', value: 'Frontend Developer' },
  { label: 'Focus', value: 'React · TypeScript · UI' },
  { label: 'Status', value: 'Open to opportunities' },
  { label: 'GitHub', value: GITHUB_URL.replace('https://', '') },
  { label: 'LinkedIn', value: LINKEDIN_URL.replace('https://', '') },
];

export const BLOG_TOPICS = [
  'React',
  'TypeScript',
  'CSS',
  'Dev tooling',
  'Learning in public',
];

export const BLOG_POSTS = [
  // {
  //   title: 'My First Blog Post',
  //   desc: 'A brief description of your blog post goes here. It should be enticing and informative.',
  //   date: '2024-01-01',
  //   topic: 'React',
  //   contents: '@blog-posts/first-post.md',
  // },
];
