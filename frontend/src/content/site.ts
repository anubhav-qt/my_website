import type { Accent } from '../lib/palette';

export const PROFILE = {
  name: 'Anubhav Joshi',
  role: 'Software Engineer (Applied AI, Backend & Distributed Systems)',
  status: 'Generative AI Engineer Trainee at Precision Design & Engineering',
  location: 'Jaipur, India',
  email: 'magicalfizz@gmail.com',
  github: 'https://github.com/anubhav-qt',
  linkedin: 'https://linkedin.com/in/anubhav-qt',
  resume: '/SWE_Resume.pdf',
};

// Home's featured cards, in this order.
export const FEATURED_IDS = ['breader', 'jello', 'dodo', 'paribelle'] as const;

// The ongoing ones: each gets a tab on the card at the top of /projects, in
// this order, and the first is the one it opens on.
export const BUILDING_IDS = ['breader', 'jello', 'dodo'] as const;

export interface CurrentlyMaking {
  title: string;
  // A percentage draws the progress bar. Without one, `status` is shown in its place.
  progress?: number;
  status?: string;
  description: string;
  highlight: string;
  descriptionEnd: string;
  tags: { label: string; href: string }[];
}

export const CURRENTLY_MAKING: Record<(typeof BUILDING_IDS)[number], CurrentlyMaking> = {
  breader: {
    title: 'Breader',
    status: '10,000 readers, live since September 2026',
    description: 'An immersive e-reader for books and manga. ',
    highlight: 'Free and open source',
    descriptionEnd: '.',
    tags: [{ label: 'writeup', href: '/scratchpad/breader-serves-10000-readers-on-a-0-hosting-bill' }],
  },
  jello: {
    title: 'Jello',
    status: 'v1.0.0',
    description: 'A music studio to play, compose, mix and practice on a computer keyboard. ',
    highlight: 'Free and open source',
    descriptionEnd: '.',
    tags: [{ label: 'writeup', href: '/scratchpad/the-start-of-something-big' }],
  },
  dodo: {
    title: 'Dodo',
    status: '0.0.1 accepted into modular-community',
    description: 'A web framework for Mojo, with the server, typed app API and database drivers ',
    highlight: 'in one package',
    descriptionEnd: '. AI and GPU work are next.',
    tags: [],
  },
};

export interface StackItem {
  name: string;
  // Where it's actually used, checked against the repos: project ids from
  // projects.ts, or `career-` plus an EXPERIENCE id below for work that isn't
  // a project on the site (the same id the career card carries on the page).
  usedIn: string[];
}

export interface StackGroup {
  label: string;
  icon: 'code' | 'server' | 'brain' | 'device' | 'cloud';
  accent: Accent;
  items: StackItem[];
}

export const STACK_GROUPS: StackGroup[] = [
  {
    label: 'Languages',
    icon: 'code',
    accent: 'sky',
    items: [
      { name: 'Python', usedIn: ['anchorate', 'spoin', 'career-anthology', 'career-pde', 'career-freelance'] },
      { name: 'TypeScript', usedIn: ['breader', 'jello', 'paribelle', 'anchorate', 'trotter', 'career-freelance'] },
      { name: 'Rust', usedIn: ['jello', 'anchorate', 'trippinator'] },
      { name: 'C++', usedIn: ['jello', 'career-anthology'] },
      { name: 'Mojo', usedIn: ['dodo'] },
    ],
  },
  {
    label: 'Backend & AI',
    icon: 'brain',
    accent: 'lilac',
    items: [
      { name: 'FastAPI', usedIn: ['anchorate', 'spoin', 'career-freelance'] },
      { name: 'NestJS', usedIn: ['paribelle'] },
      { name: 'Hono', usedIn: ['breader'] },
      { name: 'LangGraph', usedIn: ['anchorate', 'spoin'] },
      { name: 'ONNX', usedIn: ['breader'] },
      { name: 'SQLAlchemy', usedIn: ['spoin', 'career-freelance'] },
      { name: 'TypeORM', usedIn: ['paribelle'] },
      { name: 'Drizzle', usedIn: ['breader', 'paribelle'] },
      { name: 'OpenCV', usedIn: ['career-pde'] },
      { name: 'PyTorch', usedIn: ['career-pde', 'career-anthology'] },
      { name: 'Triton', usedIn: ['career-anthology'] },
      { name: 'CUDA', usedIn: ['career-anthology'] },
    ],
  },
  {
    label: 'Data',
    icon: 'server',
    accent: 'green',
    items: [
      { name: 'PostgreSQL', usedIn: ['breader', 'paribelle', 'spoin', 'anchorate', 'career-freelance'] },
      { name: 'PgBouncer', usedIn: ['anchorate'] },
      { name: 'pgvector', usedIn: ['paribelle', 'spoin'] },
      { name: 'Redis', usedIn: ['breader', 'paribelle', 'anchorate', 'career-pde'] },
      { name: 'SQLite', usedIn: ['dodo'] },
      { name: 'Kafka', usedIn: ['career-pde'] },
      { name: 'Pinecone', usedIn: ['anchorate'] },
    ],
  },
  {
    label: 'Infrastructure',
    icon: 'cloud',
    accent: 'ochre',
    items: [
      { name: 'AWS', usedIn: ['anchorate', 'breader'] },
      { name: 'Google Cloud', usedIn: ['breader'] },
      { name: 'Azure', usedIn: ['breader'] },
      { name: 'Cloudflare', usedIn: ['breader', 'paribelle'] },
      { name: 'Docker', usedIn: ['breader', 'paribelle', 'spoin', 'anchorate', 'career-pde', 'career-freelance'] },
      { name: 'Docker Compose', usedIn: ['breader', 'paribelle', 'spoin', 'anchorate', 'career-pde', 'career-freelance'] },
      { name: 'Kubernetes', usedIn: ['anchorate', 'career-pde'] },
      { name: 'Linux', usedIn: ['breader', 'paribelle'] },
      { name: 'Caddy', usedIn: ['paribelle', 'career-freelance'] },
      { name: 'cloudflared', usedIn: ['breader', 'paribelle', 'career-freelance'] },
      { name: 'age', usedIn: ['breader', 'paribelle'] },
    ],
  },
  {
    label: 'Frontend',
    icon: 'device',
    accent: 'rose',
    items: [
      { name: 'Next.js', usedIn: ['paribelle', 'spoin', 'anchorate', 'career-freelance'] },
      { name: 'React', usedIn: ['breader', 'paribelle', 'spoin', 'anchorate', 'career-freelance'] },
      { name: 'React Native', usedIn: ['career-freelance'] },
      { name: 'Svelte', usedIn: ['jello'] },
      { name: 'Tauri', usedIn: ['jello', 'trotter'] },
      { name: 'Tailwind CSS', usedIn: ['paribelle', 'anchorate', 'career-freelance'] },
    ],
  },
];

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  headline: string;
  bullets: string[];
  // The scratchpad writeup that tells this one in full, if there is one.
  story?: string;
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'pde',
    company: 'Precision Design & Engineering',
    role: 'Generative AI Engineer Trainee',
    period: 'Sep 2026 to Present',
    headline: 'An AI agent platform, Welga and production services for engineering drawings, full-time and on-site.',
    bullets: [
      'I built the in-house AI agent platform behind our engineering-drawing features. Parallel agents use tools to pull out parts, dimensions and tables.',
      'On our internal tasks it cut cost and response time by more than half, and made building new features about ten times faster.',
      'A CNC verification engine reads the factory machine files and checks holes, cuts and sizes against the drawing. It flags a hole more than 0.8 mm off or a cut angle more than 1 degree off.',
      "Welga, the computer vision algorithm I made, splits drawings into notes, legends, symbols and parts across scales, with no trained model. Drawing features old and new run it first. It's being prepared for patenting.",
      'Expert corrections to AI results become rules for later runs. That human-in-the-loop feedback pipeline is live for the team.',
      'I moved PDF and computer vision work into its own service with a memory-aware job scheduler. It stopped out-of-memory failures and cut the memory of one heavy step by 68%.',
      'A shared LLM gateway keeps per-model rate limits in Redis. They back off when a provider throttles and recover as quota comes back, and it streams from OpenAI and Anthropic.',
    ],
  },
  {
    id: 'freelance',
    company: 'Freelance',
    role: 'Software Engineer',
    period: 'Sep 2026 to Present',
    headline: 'Paid mobile and web projects alongside PDE, both done solo.',
    bullets: [
      'Pixel to Paint, a storefront for a wall-art brand. The web app is built, the API and admin are next.',
      "Food Hunter, previously Cafe Hopper, is about what people actually order. Scan a restaurant bill and it feeds the bestsellers and bill-verified reviews. Delivered and live.",
      'The mobile app uses React Native and Expo, with a FastAPI and PostgreSQL backend for authentication, bill processing, search and feeds. Hippo helps people find food around their taste.',
    ],
  },
  {
    id: 'anthology',
    company: 'Anthology',
    role: 'ML Engineer',
    period: 'Oct 2026 to Nov 2026',
    headline: 'GPU inference speedups and an RL task, freelance and remote, with a team in SF.',
    bullets: [
      'Anthology is part of Polymath, which is backed by Y Combinator. I worked remotely with their team in San Francisco, alongside PDE.',
      'I made Kokoro-82M text-to-speech faster on H100 GPUs with batched synthesis, CUDA graphs and fused Triton kernels.',
      'The H100 reference runs were 1.44 to 1.50 times the starter speed, with no failures across 3,264 requests.',
      'I also designed an RL task that trains AI agents to speed up GPU inference, with an isolated grader that checks both correctness and speed.',
    ],
  },
  {
    id: 'anchorate',
    company: 'Anchorate',
    role: 'Co-Founder & CTO',
    period: 'Jan 2026 to Oct 2026',
    headline: 'Ten months, a team of 7, Anchor8 and Cargonto, and a lot of growing as an engineer.',
    bullets: [
      'Cofounded with my friend Vasu. Anchor8 sits between AI agents and their tools and checks every tool call and result, sending the unclear ones to humans. The first version is still on pip as `pip install anchor8`.',
      'Ran a team of 7 from January through October 2026, and designed at system level instead of feature level for the first time.',
      'I designed the platform end to end: a Rust (Axum) gateway, a FastAPI classifier, Python and TypeScript SDKs, and a Next.js dashboard on PostgreSQL, Redis and S3-compatible storage. I also handled infrastructure and PR reviews.',
      'I built a8, a 124M-parameter risk classifier for the later design. It reads a 100k-token agent history in about 195 ms on one RTX 5070, for every tool call. It is still a prototype, not wired into the product.',
      "Anchorate was accepted into Anthropic's Claude Partner Program and NVIDIA Inception.",
    ],
    story: '/scratchpad/my-professional-journey-till-now',
  },
  {
    id: 'blinkadz',
    company: 'BlinkAdz',
    role: 'Software Engineering Intern',
    period: 'Feb 2025 to Apr 2025',
    headline: 'First internship: LinkedIn APIs, LLM workflows and a Google ADK video ad pipeline in Jaipur.',
    bullets: [
      'First internship, at the start of my 3rd year, sitting next to the CEO in an open office in Jaipur.',
      "Shipped features and integrated LinkedIn's marketing APIs, so customers could create and run ads and campaigns from the platform. That cut manual ad creation time by 95%.",
      'Then two months of research and then building an end-to-end video ad creation pipeline on Google ADK, which had only just been released, so everything was trial and error.',
    ],
    story: '/scratchpad/my-professional-journey-till-now',
  },
];

export const EDUCATION = {
  degree: 'B.Tech, Computer Science (specialization in AI & ML)',
  school: 'Manipal University Jaipur',
  period: 'Aug 2022 to Jul 2026',
  cgpa: '9.28/10',
  honor: "Dean's List and Student Excellence Award, all 8 semesters",
  note: 'Also spent an entire semester as Vice Chair of the IEEE GRSS (Geoscience and Remote Sensing Society) student chapter.',
  certifications: [
    {
      name: 'Claude Certified Developer - Professional',
      issuer: 'Anthropic',
      date: 'Nov 2026',
      url: 'https://www.credly.com/badges/2c870b45-9153-49a7-ac2a-5497ef626dbf',
    },
  ],
};

