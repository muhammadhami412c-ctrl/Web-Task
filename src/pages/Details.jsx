import { useEffect } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';

const STORAGE_KEY = 'webtask_crud_students';

const SAMPLE_RECORD = {
  id: 'sample-001',
  name: 'Sample Student Record',
  email: 'sample@webtask.studio',
  course: 'React Router & State Architecture',
  status: 'Active',
  note: 'This fallback sample appears when /details is opened directly without route state.',
};

const findLocalRecordById = (recordId) => {
  if (recordId === undefined || recordId === '') {
    return null;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return null;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return null;
    }
    return parsed.find((entry) => String(entry.id) === String(recordId)) ?? null;
  } catch {
    return null;
  }
};

const formatFieldValue = (key, value) => {
  if (key === 'password') {
    return '•••••••• (masked)';
  }
  if (value === null || value === undefined || value === '') {
    return '—';
  }
  if (typeof value === 'object') {
    if (key === 'address') {
      const parts = [value.street, value.suite, value.city, value.zipcode].filter(Boolean);
      return parts.join(', ');
    }
    if (key === 'company') {
      return [value.name, value.catchPhrase].filter(Boolean).join(' — ');
    }
    return JSON.stringify(value);
  }
  return String(value);
};

const Details = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const stateItem = location.state?.item ?? null;
  const stateSource = location.state?.source ?? null;

  const localFallback = stateItem === null ? findLocalRecordById(id) : null;
  const record = stateItem ?? localFallback ?? SAMPLE_RECORD;
  const isFallbackSample = stateItem === null && localFallback === null;

  const sourceLabel =
    stateSource === 'crud'
      ? 'CRUD Manager (localStorage)'
      : stateSource === 'api'
        ? 'API Explorer (JSONPlaceholder)'
        : stateSource === 'firebase'
          ? 'Firebase Firestore'
          : localFallback !== null
            ? 'LocalStorage Lookup'
            : 'Direct Route Fallback Sample';

  useEffect(() => {
    const titleName = record.name ?? 'Record';
    document.title = `${titleName} Details | WebTask Studio`;
  }, [record.name]);

  const handleGoBack = () => {
    navigate(-1);
  };

  const entries = Object.entries(record);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleGoBack}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-100"
        >
          &larr; Go Back
        </button>

        <span className="rounded-full bg-primary-50 px-3.5 py-1 text-xs font-semibold text-primary-700">
          {`Source: ${sourceLabel}`}
        </span>
      </div>

      {isFallbackSample && (
        <aside
          aria-label="Fallback Record Notice"
          className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
        >
          <p className="font-semibold">
            {id !== undefined
              ? `No live record data was passed for ID "${id}".`
              : 'Opened Details view directly without a selected record.'}
          </p>
          <p className="mt-1 text-xs text-amber-800">
            Showing a sample record below. Select &ldquo;View Details&rdquo; on any item in{' '}
            <Link to="/crud" className="font-semibold underline">
              CRUD Manager
            </Link>{' '}
            or{' '}
            <Link to="/api" className="font-semibold underline">
              API Explorer
            </Link>{' '}
            to inspect live data.
          </p>
        </aside>
      )}

      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
        <header className="border-b border-slate-200 bg-slate-50/80 px-6 py-6 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {`Record ID: ${id ?? record.id ?? 'N/A'}`}
              </p>
              <h1 className="mt-1 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                {record.name ?? 'Record Details'}
              </h1>
            </div>

            {record.status !== undefined && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  record.status === 'Active'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-primary-100 text-primary-800'
                }`}
              >
                {record.status}
              </span>
            )}
          </div>
        </header>

        <dl className="divide-y divide-slate-100 px-6 py-2 sm:px-8">
          {entries.map(([key, value]) => (
            <div
              key={key}
              className="grid gap-1 py-4 sm:grid-cols-3 sm:gap-4"
            >
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {key}
              </dt>
              <dd className="text-sm font-medium break-words text-slate-900 sm:col-span-2">
                {formatFieldValue(key, value)}
              </dd>
            </div>
          ))}
        </dl>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:px-8">
          <div className="flex flex-wrap gap-3">
            <Link
              to="/crud"
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              Go to CRUD Manager
            </Link>
            <Link
              to="/api"
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              Go to API Explorer
            </Link>
            <Link
              to="/firebase"
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              Go to Firebase Form
            </Link>
          </div>
        </footer>
      </article>
    </div>
  );
};

export default Details;
