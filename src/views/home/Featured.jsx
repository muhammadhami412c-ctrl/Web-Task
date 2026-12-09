import { useEffect, useState } from 'react';
import { FEATURED_CATEGORIES, FEATURED_ITEMS, fetchSiteData } from '../../data/siteData';

function Featured() {
  const [items, setItems] = useState(FEATURED_ITEMS);
  const [activeCategory, setActiveCategory] = useState('All');
  const [dataSource, setDataSource] = useState('local-fallback');

  useEffect(() => {
    let active = true;
    fetchSiteData('featured').then((result) => {
      if (active && Array.isArray(result.data)) {
        setItems(result.data);
        setDataSource(result.source);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section id="featured-modules" className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-700">
              Curriculum Modules &bull; {dataSource === 'remote' ? 'Live Feed' : 'Verified Notes'}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Featured Web Technologies Topics
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Filter core architecture patterns by topic to inspect how routing, styling, and browser
              storage work together.
            </p>
          </div>

          <div role="tablist" aria-label="Filter featured modules" className="flex flex-wrap gap-2">
            {FEATURED_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isSelected
                      ? 'bg-primary-700 text-white shadow-sm'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-primary-300 hover:text-primary-700'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
                    {item.category}
                  </span>
                  <span className="text-xs font-medium text-slate-500">{item.readTime}</span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>

              <ul className="mt-5 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Featured;
