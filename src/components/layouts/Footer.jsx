import { Link } from 'react-router-dom';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-lg font-bold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-xs font-extrabold text-white">
                WT
              </span>
              <span>WebTech Studio</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              A complete React, Vite, Tailwind CSS, and React Router Single Page Application built from Web
              Technologies study notes with live CRUD and local session persistence.
            </p>
          </div>

          <nav aria-label="Footer Pages">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Explore Pages</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home &amp; CRUD Workspace
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About the Architecture
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact &amp; Support
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Footer Account Links">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Account &amp; Stack</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/login" className="transition-colors hover:text-white">
                  Sign In (Demo User Ready)
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition-colors hover:text-white">
                  Create Account
                </Link>
              </li>
              <li className="pt-1 text-xs text-slate-400">
                Built with React 19, Vite 8, Tailwind CSS v4 &amp; React Router v7
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; {year} WebTech Studio. All client-side routes verified.</p>
          <p>Semantic HTML5 landmarks &bull; Persistent localStorage state</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
