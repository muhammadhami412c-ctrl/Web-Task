import { Link } from 'react-router-dom';

function CtaBanner({
  eyebrow = 'Ready to build?',
  title = 'Explore the full Web Technologies workspace',
  description = 'Test live CRUD note management, inspect responsive Tailwind layouts, or sign in with the 1-click demo user.',
  primaryLabel = 'Open Study Manager',
  primaryTo = '/',
  secondaryLabel = 'Get in Touch',
  secondaryTo = '/contact',
}) {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary-900 px-6 py-10 text-white shadow-xl sm:px-12 sm:py-14">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-200">{eyebrow}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
              <p className="mt-3 text-base leading-relaxed text-primary-100">{description}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={primaryTo}
                className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-900 shadow-sm transition-colors hover:bg-primary-50"
              >
                {primaryLabel}
              </Link>
              <Link
                to={secondaryTo}
                className="rounded-xl border border-white/40 bg-primary-800/60 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaBanner;
