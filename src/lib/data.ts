export const GITHUB_URL = 'https://github.com/Jesse9009';

export const LINKEDIN_URL = 'https://linkedin.com/in/jesseanderson12/';

export const PROJECTS: {
  name: string;
  desc: string;
  tags: string[];
  thumb: string;
  github: string;
  live: string;
}[] = [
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
      'JavaScript',
      'Vue.js',
      'Tailwind',
      'Styled Components',
      'Accessibility (a11y)',
    ],
  },
  {
    title: 'Backend & APIs',
    chips: [
      'Node.js',
      'Express',
      'GraphQL',
      'REST APIs',
      'Apollo Client',
      'Drizzle ORM',
      'PostgreSQL',
    ],
  },
  {
    title: 'Cloud & DevOps',
    chips: ['AWS', 'Terraform', 'GitHub Actions', 'CI/CD'],
  },
  {
    title: 'Testing & Tooling',
    chips: [
      'Jest',
      'React Testing Library',
      'Vite',
      'Webpack',
      'ESLint',
      'Prettier',
      'Git',
    ],
  },
];

export const ABOUT_DETAILS = [
  { label: 'Role', value: 'Software Engineer' },
  {
    label: 'Focus',
    value: 'Frontend · React & TypeScript · Node.js & APIs · AWS & Cloud',
  },
  { label: 'Status', value: 'Open to opportunities' },
  { label: 'GitHub', value: GITHUB_URL.replace('https://', '') },
  { label: 'LinkedIn', value: LINKEDIN_URL.replace('https://', '') },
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
