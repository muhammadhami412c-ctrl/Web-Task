import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

const ApiExplorer = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(API_URL);
      setUsers(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Failed to fetch user records from the remote API.';
      setError(`API Request Error: ${message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = 'API Explorer | WebTask Studio';

    let isMounted = true;

    const loadOnMount = async () => {
      try {
        const response = await axios.get(API_URL);
        if (isMounted) {
          setUsers(Array.isArray(response.data) ? response.data : []);
          setError('');
        }
      } catch (err) {
        if (isMounted) {
          const message =
            err instanceof Error
              ? err.message
              : 'Failed to fetch user records from the remote API.';
          setError(`API Request Error: ${message}`);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadOnMount();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleViewDetails = (user) => {
    navigate(`/details/${user.id}`, {
      state: { item: user, source: 'api' },
    });
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredUsers = users.filter((user) => {
    if (normalizedQuery === '') {
      return true;
    }
    const nameMatch = user.name.toLowerCase().includes(normalizedQuery);
    const emailMatch = user.email.toLowerCase().includes(normalizedQuery);
    const companyMatch =
      user.company?.name?.toLowerCase().includes(normalizedQuery) ?? false;
    return nameMatch || emailMatch || companyMatch;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
            Axios REST Integration
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
            External JSON API Explorer
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Fetching live records from{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
              {API_URL}
            </code>
            .
          </p>
        </div>

        <button
          type="button"
          onClick={fetchUsers}
          disabled={loading}
          className="shrink-0 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Loading...' : 'Refresh Data'}
        </button>
      </section>

      {/* Search Bar */}
      <section aria-label="Search API Users" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <label htmlFor="api-search" className="sr-only">
              Search users by name, email, or company
            </label>
            <input
              id="api-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter users by name, email, or company..."
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
            />
          </div>
          <p className="text-xs font-semibold text-slate-600">
            {`Showing ${filteredUsers.length} of ${users.length} users`}
          </p>
        </div>
      </section>

      {/* Loading State */}
      {loading && (
        <section aria-label="Loading API Records" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((slot) => (
            <div
              key={slot}
              className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="h-5 w-2/3 rounded bg-slate-200" />
              <div className="mt-2 h-3.5 w-1/2 rounded bg-slate-100" />
              <div className="mt-5 space-y-2">
                <div className="h-3 w-full rounded bg-slate-100" />
                <div className="h-3 w-5/6 rounded bg-slate-100" />
              </div>
              <div className="mt-5 h-9 w-28 rounded-xl bg-slate-200" />
            </div>
          ))}
        </section>
      )}

      {/* Error Banner */}
      {!loading && error !== '' && (
        <section
          role="alert"
          className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-900 sm:flex-row sm:items-center"
        >
          <div>
            <h2 className="text-base font-bold">Could not load API data</h2>
            <p className="mt-1 text-sm text-rose-700">{error}</p>
          </div>
          <button
            type="button"
            onClick={fetchUsers}
            className="rounded-xl bg-rose-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-800"
          >
            Retry Request
          </button>
        </section>
      )}

      {/* Results Grid */}
      {!loading && error === '' && (
        <>
          {filteredUsers.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-base font-semibold text-slate-800">
                {`No users matched "${searchQuery}"`}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try another search term or clear the filter.
              </p>
            </div>
          ) : (
            <section
              aria-label="API User Records"
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredUsers.map((user) => (
                <article
                  key={user.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-primary-300 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="text-lg font-bold text-slate-950">{user.name}</h2>
                        <p className="text-xs font-medium text-primary-700">{`@${user.username}`}</p>
                      </div>
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                        {`ID #${user.id}`}
                      </span>
                    </div>

                    <dl className="mt-4 space-y-1.5 text-xs text-slate-600">
                      <div className="truncate">
                        <dt className="inline font-semibold text-slate-800">Email: </dt>
                        <dd className="inline">{user.email}</dd>
                      </div>
                      <div className="truncate">
                        <dt className="inline font-semibold text-slate-800">Company: </dt>
                        <dd className="inline">{user.company?.name ?? 'N/A'}</dd>
                      </div>
                      <div className="truncate">
                        <dt className="inline font-semibold text-slate-800">City: </dt>
                        <dd className="inline">{user.address?.city ?? 'N/A'}</dd>
                      </div>
                      <div className="truncate">
                        <dt className="inline font-semibold text-slate-800">Website: </dt>
                        <dd className="inline">{user.website}</dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleViewDetails(user)}
                    className="mt-5 w-full rounded-xl bg-primary-50 px-4 py-2.5 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-100"
                  >
                    View Details &rarr;
                  </button>
                </article>
              ))}
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default ApiExplorer;
