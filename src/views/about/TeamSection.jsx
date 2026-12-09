import { TEAM_MEMBERS } from '../../data/siteData';

function TeamSection() {
  return (
    <section className="border-t border-slate-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-700">
            Meet the Maintainers
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            People behind the curriculum
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Each view layer is maintained with strict completion, accessible HTML5 structure, and
            verifiable build pipelines.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-700 text-sm font-bold text-white shadow-sm">
                    {member.initials}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                    <p className="text-xs font-semibold text-primary-700">{member.role}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">{member.bio}</p>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-3">
                <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                  Focus: {member.specialty}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamSection;
