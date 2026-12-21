import { Link } from 'react-router-dom';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/crud', label: 'CRUD Manager' },
  { to: '/api', label: 'API Explorer' },
  { to: '/firebase', label: 'Firebase Form' },
  { to: '/details', label: 'Details' },
  { to: '/login', label: 'Sign In' },
  { to: '/register', label: 'Sign Up' },
];

const TECH_STACK = [
  'React 19',
  'Vite',
  'Tailwind CSS',
  'React Router',
  'Axios',
  'Firebase Auth',
  'Firebase Firestore',
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <section aria-label="About WebTask Studio">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-base font-bold text-slate-950"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-600 text-xs font-extrabold text-white">
              WT
            </span>
            <span>WebTask Studio</span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Multi-page React workspace demonstrating interactive state, localStorage
            CRUD persistence, Axios REST fetching, and Firebase Firestore integration.
          </p>
        </section>

        <nav aria-label="Footer Navigation">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Modules
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {FOOTER_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-slate-600 transition-colors hover:text-primary-700"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-label="Technology Stack">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Technology Stack
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {TECH_STACK.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="border-t border-slate-100 bg-slate-50/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <p>{`© ${currentYear} WebTask Studio. All rights reserved.`}</p>
          <p>Built with semantic HTML5 &amp; ES6+ React patterns.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
