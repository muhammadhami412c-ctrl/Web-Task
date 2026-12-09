function ContactHero() {
  return (
    <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-primary-200 bg-primary-50 px-3.5 py-1 text-xs font-semibold text-primary-700">
            Contact &amp; Inquiries
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Send a message to the WebTech team
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Have a question about React Router, Tailwind CSS, or deploying this SPA? Submit the
            validated form below—submissions post to Formspree when configured or save safely to
            localStorage.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ContactHero;
