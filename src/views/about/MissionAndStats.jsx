import { ABOUT_STATS, MISSION_PILLARS } from '../../data/siteData';

function MissionAndStats() {
  return (
    <section className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Stats grid */}
        <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <dt className="text-xs font-semibold uppercase tracking-wider text-primary-700">
                {stat.label}
              </dt>
              <dd className="mt-2 text-3xl font-extrabold text-slate-950">{stat.value}</dd>
              <p className="mt-1.5 text-sm text-slate-600">{stat.detail}</p>
            </div>
          ))}
        </dl>

        {/* Engineering Pillars */}
        <div className="mt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-700">
              Engineering Standards
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Built around three non-negotiable pillars
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {MISSION_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-slate-900">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MissionAndStats;
