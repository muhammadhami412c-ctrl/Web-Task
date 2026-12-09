export const CRUD_STORAGE_KEY = 'webtech_study_notes';
export const CONTACT_STORAGE_KEY = 'webtech_contact_submissions';

export const DEMO_USER = {
  id: 'demo-user-1',
  name: 'Alex Rivera',
  email: 'alex@webtech.dev',
  password: 'Password123!',
  role: 'Web Tech Learner',
};

export const FEATURED_CATEGORIES = ['All', 'React', 'Routing', 'Tailwind', 'Storage'];

export const FEATURED_ITEMS = [
  {
    id: 'feat-1',
    title: 'Component-Driven Architecture',
    category: 'React',
    badge: 'Core Pattern',
    readTime: '6 min read',
    description:
      'Break complex pages into focused views, reusable UI primitives, and shared layout shells for maintainable codebases.',
    highlights: ['Single-responsibility views', 'Props & composition', 'Semantic HTML5 landmarks'],
  },
  {
    id: 'feat-2',
    title: 'Client-Side SPA Routing',
    category: 'Routing',
    badge: 'Navigation',
    readTime: '5 min read',
    description:
      'Configure BrowserRouter, nested layouts, active NavLink states, and graceful fallback routes without full-page reloads.',
    highlights: ['Zero-reload transitions', 'Active route indicators', '404 fallback handling'],
  },
  {
    id: 'feat-3',
    title: 'Utility-First Design Systems',
    category: 'Tailwind',
    badge: 'Styling',
    readTime: '7 min read',
    description:
      'Use responsive breakpoints, custom primary theme palettes, and accessible contrast scales to ship cohesive interfaces rapidly.',
    highlights: ['sm to 2xl responsive grids', 'Custom primary-50..950 scale', 'Accessible focus rings'],
  },
  {
    id: 'feat-4',
    title: 'Persistent Browser State',
    category: 'Storage',
    badge: 'State Sync',
    readTime: '4 min read',
    description:
      'Synchronize CRUD collections, authentication sessions, and form submissions cleanly with localStorage and safe JSON parsing.',
    highlights: ['Safe JSON recovery', 'Instant CRUD persistence', 'Reset-to-defaults support'],
  },
  {
    id: 'feat-5',
    title: 'Hooks & Context State',
    category: 'React',
    badge: 'State Flow',
    readTime: '8 min read',
    description:
      'Share authenticated user sessions across the navbar, auth forms, and protected experiences using React Context and custom hooks.',
    highlights: ['useAuth custom hook', 'useEffect document titles', 'Controlled form validation'],
  },
  {
    id: 'feat-6',
    title: 'Responsive Flex & Grid Layouts',
    category: 'Tailwind',
    badge: 'Layout',
    readTime: '5 min read',
    description:
      'Combine CSS Grid card matrices with Flexbox headers and sticky footers so every viewport stays balanced and readable.',
    highlights: ['Mobile-first breakpoints', 'Sticky header navigation', 'Balanced card heights'],
  },
];

export const INITIAL_CRUD_ITEMS = [
  {
    id: 'note-101',
    title: 'Semantic HTML5 Landmarks',
    category: 'HTML & Accessibility',
    level: 'Beginner',
    summary: 'Structure pages with header, nav, main, section, article, and footer for screen readers and SEO.',
    updatedAt: '2026-12-01',
  },
  {
    id: 'note-102',
    title: 'React Router v7 Navigation',
    category: 'Routing',
    level: 'Intermediate',
    summary: 'Use BrowserRouter, Routes, Route, and NavLink instead of raw anchor tags for internal SPA links.',
    updatedAt: '2026-12-03',
  },
  {
    id: 'note-103',
    title: 'Tailwind v4 Theme Tokens',
    category: 'CSS & Tailwind',
    level: 'Intermediate',
    summary: 'Define custom @theme color scales from 50 to 950 and apply responsive utility classes across breakpoints.',
    updatedAt: '2026-12-05',
  },
  {
    id: 'note-104',
    title: 'LocalStorage CRUD Persistence',
    category: 'Browser APIs',
    level: 'Advanced',
    summary: 'Wrap JSON.parse and JSON.stringify in try/catch guards to keep client-side datasets resilient.',
    updatedAt: '2026-12-07',
  },
];

export const CRUD_CATEGORIES = [
  'HTML & Accessibility',
  'Routing',
  'CSS & Tailwind',
  'React Hooks',
  'Browser APIs',
];

export const CRUD_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export const TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Maya Chen',
    role: 'Frontend Instructor',
    cohort: 'WebTech Cohort 2026',
    quote:
      'Having live CRUD persistence, client-side routing, and real form validation in a single cleanly structured repo makes teaching modern React effortless.',
    rating: 5,
    initials: 'MC',
  },
  {
    id: 'test-2',
    name: 'Daniel Okafor',
    role: 'Full-Stack Developer',
    cohort: 'UI Architecture Track',
    quote:
      'The separation between pages, views, context, and data helpers mirrors real production codebases without unnecessary boilerplate.',
    rating: 5,
    initials: 'DO',
  },
  {
    id: 'test-3',
    name: 'Sofia Lindqvist',
    role: 'Product Designer & Dev',
    cohort: 'Design Systems Lab',
    quote:
      'Every interactive element—from the FAQ accordion to the demo sign-in flow—responds immediately with clear visual feedback and accessible markup.',
    rating: 5,
    initials: 'SL',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Why use react-router-dom instead of standard HTML anchor tags?',
    answer:
      'Standard <a href="..."> links trigger full browser reloads and discard in-memory React state. Using <Link> and <NavLink> updates the URL via the History API while swapping views instantaneously.',
  },
  {
    id: 'faq-2',
    question: 'How does the Study Notes CRUD manager persist changes?',
    answer:
      'Every Create, Update, Delete, and Reset action syncs directly with localStorage under the webtech_study_notes key, so your edits remain intact across page refreshes and route changes.',
  },
  {
    id: 'faq-3',
    question: 'Do I need a backend server to test Sign Up, Sign In, and Contact?',
    answer:
      'No backend is required. Authentication stores users and sessions in localStorage via AuthContext, and the Contact form either posts to VITE_FORMSPREE_ENDPOINT when configured or safely persists submissions locally.',
  },
  {
    id: 'faq-4',
    question: 'How are Tailwind CSS theme colors and responsive breakpoints configured?',
    answer:
      'Tailwind CSS v4 is wired through @tailwindcss/vite with a custom primary-50 through primary-950 scale in src/index.css, paired with mobile-first sm, md, lg, and xl layout grids.',
  },
];

export const ABOUT_STATS = [
  { id: 'stat-1', label: 'Core SPA Routes', value: '5+', detail: 'Home, About, Contact, Login, Register + 404 fallback' },
  { id: 'stat-2', label: 'Modular Views', value: '15+', detail: 'Dedicated view sections organized by page domain' },
  { id: 'stat-3', label: 'Persistence Keys', value: '4', detail: 'Notes, users, active session, and contact messages' },
  { id: 'stat-4', label: 'Lighthouse Ready', value: '100%', detail: 'Semantic HTML5 landmarks and responsive layouts' },
];

export const MISSION_PILLARS = [
  {
    id: 'pillar-1',
    title: 'Zero Dead Controls',
    description:
      'Every button, filter tab, accordion toggle, and form input is backed by deterministic React state, inline validation, and clear user feedback.',
  },
  {
    id: 'pillar-2',
    title: 'Semantic Accessibility',
    description:
      'Consistent landmarks (<header>, <nav>, <main>, <section>, <article>, <footer>), explicit labels, and keyboard-friendly controls across every route.',
  },
  {
    id: 'pillar-3',
    title: 'Clean Separation of Concerns',
    description:
      'Pages compose domain views, context providers manage global auth state, and siteData isolates data schemas and async fetch helpers.',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'team-1',
    name: 'Elena Vance',
    role: 'Lead Frontend Architect',
    bio: 'Designs modular React architectures, routing patterns, and state persistence layers for modern web apps.',
    specialty: 'React & Routing',
    initials: 'EV',
  },
  {
    id: 'team-2',
    name: 'Marcus Thorne',
    role: 'Design Systems Engineer',
    bio: 'Crafts accessible Tailwind CSS component libraries, responsive grids, and cohesive color tokens.',
    specialty: 'Tailwind & A11y',
    initials: 'MT',
  },
  {
    id: 'team-3',
    name: 'Priya Nair',
    role: 'Curriculum & QA Lead',
    bio: 'Maintains interactive Web Technologies labs, automated verification checks, and developer documentation.',
    specialty: 'Testing & Docs',
    initials: 'PN',
  },
];

export const CONTACT_INFO_CARDS = [
  {
    id: 'contact-1',
    title: 'Course & Studio Desk',
    value: 'hello@webtech.dev',
    detail: 'Typical response within one business day for curriculum or project questions.',
    badge: 'Email',
  },
  {
    id: 'contact-2',
    title: 'Lab Hours',
    value: 'Mon – Fri, 09:00 – 17:00',
    detail: 'Live office hours for React Router, Tailwind CSS, and browser storage debugging.',
    badge: 'Support',
  },
  {
    id: 'contact-3',
    title: 'Campus & Remote',
    value: 'Building 4, Web Lab & Virtual',
    detail: 'Hybrid studio collaboration with local Vite dev workflows and GitHub Pages deploys.',
    badge: 'Location',
  },
];

/**
 * Async helper to load site showcase data with try/catch error handling and fallback data.
 * Uses an optional VITE_SITE_DATA_URL endpoint when configured, falling back cleanly to local constants.
 */
export async function fetchSiteData(section = 'all') {
  const fallbackPayload = {
    featured: FEATURED_ITEMS,
    testimonials: TESTIMONIALS,
    faq: FAQ_ITEMS,
    stats: ABOUT_STATS,
    team: TEAM_MEMBERS,
    contactInfo: CONTACT_INFO_CARDS,
  };

  try {
    const endpoint = import.meta.env.VITE_SITE_DATA_URL;
    if (endpoint) {
      const response = await fetch(endpoint, { headers: { Accept: 'application/json' } });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} while fetching site data`);
      }
      const remoteData = await response.json();
      const merged = { ...fallbackPayload, ...remoteData };
      return {
        data: section === 'all' ? merged : (merged[section] ?? fallbackPayload[section]),
        source: 'remote',
      };
    }

    await new Promise((resolve) => setTimeout(resolve, 60));
    return {
      data: section === 'all' ? fallbackPayload : fallbackPayload[section],
      source: 'local-fallback',
    };
  } catch (error) {
    console.warn('fetchSiteData fell back to local dataset:', error);
    return {
      data: section === 'all' ? fallbackPayload : fallbackPayload[section],
      source: 'error-fallback',
    };
  }
}
