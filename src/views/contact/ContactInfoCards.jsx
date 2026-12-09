import { CONTACT_INFO_CARDS } from '../../data/siteData';

function ContactInfoCards() {
  return (
    <section aria-label="Contact Details" className="bg-slate-50 pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {CONTACT_INFO_CARDS.map((card) => (
            <article
              key={card.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="inline-flex rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
                {card.badge}
              </span>
              <h2 className="mt-3 text-lg font-bold text-slate-900">{card.title}</h2>
              <p className="mt-1 text-sm font-semibold text-primary-700">{card.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ContactInfoCards;
