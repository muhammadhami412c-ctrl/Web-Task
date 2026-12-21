import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const MODULE_LINKS = [
  {
    to: '/crud',
    badge: 'LocalStorage CRUD',
    title: 'CRUD Manager',
    description:
      'Create, edit, update, delete, search, and filter student records with automatic localStorage persistence.',
  },
  {
    to: '/api',
    badge: 'Axios REST',
    title: 'API Explorer',
    description:
      'Fetch live JSONPlaceholder users on mount using Axios async/await with loading, error, and search states.',
  },
  {
    to: '/firebase',
    badge: 'Cloud Firestore',
    title: 'Firebase Form',
    description:
      'Submit student records to Cloud Firestore via addDoc and query stored documents via getDocs.',
  },
  {
    to: '/details',
    badge: 'Dynamic Routing',
    title: 'Record Details',
    description:
      'Inspect complete item metadata via URL params and router state with seamless browser history controls.',
  },
];

const Home = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    document.title = 'Home | WebTask Studio';
  }, []);

  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (trimmedName === '' || trimmedEmail === '' || trimmedPassword === '') {
      setFormError('Please fill in name, email, and password before submitting.');
      return;
    }

    if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      setFormError('Please enter a valid email address.');
      return;
    }

    if (trimmedPassword.length < 6) {
      setFormError('Password must be at least 6 characters long.');
      return;
    }

    setFormError('');
    setSubmittedData({
      name: trimmedName,
      email: trimmedEmail,
      passwordLength: trimmedPassword.length,
      submittedAt: new Date().toLocaleTimeString(),
    });
  };

  const handleClearForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setFormError('');
    setSubmittedData(null);
  };

  const parityLabel = count % 2 === 0 ? 'Even' : 'Odd';
  const signLabel = count > 0 ? 'Positive' : count < 0 ? 'Negative' : 'Neutral (Zero)';

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
      {/* Module Overview Section */}
      <section
        aria-labelledby="home-overview-heading"
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10"
      >
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
            Interactive React &amp; ES6+ Workspace
          </span>
          <h1
            id="home-overview-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
          >
            Modern Multi-Page React Architecture
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Explore reactive state management, controlled forms, localStorage CRUD operations,
            Axios REST API fetching, and Cloud Firestore integration across five dedicated routes.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MODULE_LINKS.map((module) => (
            <article
              key={module.to}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-5 transition-all hover:border-primary-300 hover:bg-white hover:shadow-sm"
            >
              <div>
                <span className="inline-block rounded-md bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-primary-800">
                  {module.badge}
                </span>
                <h2 className="mt-3 text-lg font-bold text-slate-900">{module.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {module.description}
                </p>
              </div>
              <Link
                to={module.to}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary-700 transition-colors hover:text-primary-800"
              >
                {`Open ${module.title}`} &rarr;
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive JS Basics Grid: Counter + Controlled Form */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Counter State Section */}
        <section
          aria-labelledby="counter-section-heading"
          className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 id="counter-section-heading" className="text-xl font-bold text-slate-950">
                  Interactive Counter State
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Powered by React <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">useState(0)</code> and ES6 arrow handlers.
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {`Status: ${signLabel}`}
              </span>
            </div>

            <div className="my-8 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 py-10">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Current Value
              </span>
              <p
                aria-live="polite"
                className="mt-2 text-6xl font-extrabold tabular-nums text-primary-700"
              >
                {count}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs text-slate-600">
                <span className="rounded-lg bg-white px-3 py-1 shadow-2xs ring-1 ring-slate-200">
                  {`Parity: ${parityLabel}`}
                </span>
                <span className="rounded-lg bg-white px-3 py-1 shadow-2xs ring-1 ring-slate-200">
                  {`Squared: ${count * count}`}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={handleDecrement}
              className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
            >
              - Decrement
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={handleIncrement}
              className="rounded-xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-700"
            >
              + Increment
            </button>
          </div>
        </section>

        {/* Controlled Form Section */}
        <section
          aria-labelledby="controlled-form-heading"
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
        >
          <h2 id="controlled-form-heading" className="text-xl font-bold text-slate-950">
            Controlled Inputs &amp; Live State
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Every keystroke updates React state immediately and validates on submit.
          </p>

          <form onSubmit={handleFormSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="home-name" className="block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <input
                id="home-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ada Lovelace"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="home-email" className="block text-sm font-medium text-slate-700">
                Email Address
              </label>
              <input
                id="home-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ada@example.com"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="home-password" className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="home-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-16 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {formError !== '' && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
              >
                {formError}
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="submit"
                className="flex-1 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-700"
              >
                Submit Form
              </button>
              <button
                type="button"
                onClick={handleClearForm}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                Clear
              </button>
            </div>
          </form>

          {/* Live Preview & Submitted Output */}
          <aside
            aria-label="Live and Submitted Form State"
            className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Live Controlled State
            </p>
            <dl className="mt-2 grid gap-1.5 text-xs text-slate-700 sm:grid-cols-3">
              <div className="truncate">
                <dt className="inline font-semibold text-slate-900">Name: </dt>
                <dd className="inline">{name !== '' ? name : '—'}</dd>
              </div>
              <div className="truncate">
                <dt className="inline font-semibold text-slate-900">Email: </dt>
                <dd className="inline">{email !== '' ? email : '—'}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-slate-900">Password: </dt>
                <dd className="inline">{`${password.length} chars`}</dd>
              </div>
            </dl>

            {submittedData !== null && (
              <article className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-900">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold">Submitted Snapshot</h3>
                  <span className="text-xs font-medium text-emerald-700">
                    {`At ${submittedData.submittedAt}`}
                  </span>
                </div>
                <p className="mt-1 text-xs">
                  {`Name: ${submittedData.name} • Email: ${submittedData.email} • Password length: ${submittedData.passwordLength} chars`}
                </p>
              </article>
            )}
          </aside>
        </section>
      </div>
    </div>
  );
};

export default Home;
