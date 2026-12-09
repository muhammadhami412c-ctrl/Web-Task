import { Link } from 'react-router-dom';
import heroArtwork from '../../assets/hero.png';

function Hero() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3.5 py-1 text-xs font-semibold text-primary-700">
            <span className="h-2 w-2 rounded-full bg-primary-600" />
            <span>Web Technologies Notes &bull; React + Tailwind SPA</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Build modular React SPAs with{' '}
            <span className="text-primary-700">real state &amp; routing</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Explore a 5-page single-page application powered by Vite, Tailwind CSS, and React Router.
            Manage study notes with persistent localStorage CRUD, test validated forms, and preview
            client-side authentication end-to-end.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-800"
            >
              <span>Create Free Account</span>
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
            >
              <span>Explore Architecture</span>
            </Link>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 sm:max-w-lg">
            <div>
              <dt className="text-xs font-medium text-slate-500">SPA Routes</dt>
              <dd className="mt-1 text-xl font-bold text-slate-900">5 + 404</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Persistence</dt>
              <dd className="mt-1 text-xl font-bold text-slate-900">localStorage</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">UI Stack</dt>
              <dd className="mt-1 text-xl font-bold text-slate-900">Tailwind v4</dd>
            </div>
          </dl>
        </div>

        <figure className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-primary-50 via-white to-slate-100 p-6 shadow-lg">
            <img
              src={heroArtwork}
              alt="WebTech Studio React and Vite architecture illustration"
              className="mx-auto h-auto w-full max-w-md rounded-2xl object-contain"
            />
          </div>
          <figcaption className="mt-3 text-center text-xs text-slate-500">
            Interactive SPA workspace powered by React 19, Vite, Tailwind CSS &amp; React Router.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default Hero;
