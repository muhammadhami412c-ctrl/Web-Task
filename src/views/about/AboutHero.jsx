import { Link } from 'react-router-dom';

function AboutHero() {
  return (
    <section className="border-b border-slate-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-primary-200 bg-primary-50 px-3.5 py-1 text-xs font-semibold text-primary-700">
            About WebTech Studio
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Clean SPA architecture from Web Technologies principles
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            This application demonstrates how semantic HTML5 landmarks, Tailwind CSS utility scales,
            React Router client-side navigation, and browser storage combine into a cohesive
            production-style Single Page Application.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/"
              className="rounded-xl bg-primary-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-800"
            >
              Try the CRUD Manager
            </Link>
            <Link
              to="/contact"
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
            >
              Contact the Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
