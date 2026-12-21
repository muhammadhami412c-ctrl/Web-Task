import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addDoc, collection, getDocs } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../config/firebase';

const FirebaseForm = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [students, setStudents] = useState([]);
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const configured = isFirebaseConfigured();

  useEffect(() => {
    document.title = 'Firebase Form | WebTask Studio';
  }, []);

  const handlePostData = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    const trimmedDepartment = department.trim();

    if (trimmedName === '' || trimmedEmail === '' || trimmedPassword === '') {
      setStatusMessage({
        type: 'error',
        text: 'Validation Error: Name, email, and password are required.',
      });
      return;
    }

    if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      setStatusMessage({
        type: 'error',
        text: 'Validation Error: Please enter a valid email address.',
      });
      return;
    }

    setSubmitting(true);
    setStatusMessage({ type: '', text: '' });

    try {
      if (!configured) {
        throw new Error(
          'Firebase keys in src/config/firebase.js are still placeholders. Replace them with your Firebase project config to enable live Firestore writes.',
        );
      }

      const docRef = await addDoc(collection(db, 'students'), {
        name: trimmedName,
        email: trimmedEmail,
        password: trimmedPassword,
        department: trimmedDepartment !== '' ? trimmedDepartment : 'General',
        createdAt: new Date().toISOString(),
      });

      if (docRef.id) {
        setStatusMessage({
          type: 'success',
          text: `Record saved to Firestore! Student ID: ${docRef.id}`,
        });
        setName('');
        setEmail('');
        setPassword('');
        setDepartment('');
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Failed to submit student record to Firebase Firestore.';
      setStatusMessage({
        type: 'error',
        text: `Firestore Submission Failed: ${message}`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleFetchStudents = async () => {
    setFetching(true);
    setStatusMessage({ type: '', text: '' });

    try {
      if (!configured) {
        throw new Error(
          'Firebase keys in src/config/firebase.js are still placeholders. Configure your project credentials before querying Firestore.',
        );
      }

      const querySnapshot = await getDocs(collection(db, 'students'));
      const fetchedRecords = querySnapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...docItem.data(),
      }));

      setStudents(fetchedRecords);
      setStatusMessage({
        type: 'info',
        text: `Fetched ${fetchedRecords.length} student record(s) from Firestore.`,
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to fetch documents from Firestore.';
      setStatusMessage({
        type: 'error',
        text: `Firestore Query Failed: ${message}`,
      });
    } finally {
      setFetching(false);
    }
  };

  const handleViewDetails = (student) => {
    navigate(`/details/${student.id}`, {
      state: { item: student, source: 'firebase' },
    });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
              Firebase Firestore SDK
            </span>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
              Firestore Student Registration
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Submit documents via <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">addDoc</code> and fetch records via{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">getDocs</code>.
            </p>
          </div>

          <span
            className={`self-start rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              configured
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {configured ? 'Firebase Configured' : 'Placeholder Config Detected'}
          </span>
        </div>

        {!configured && (
          <aside
            aria-label="Firebase Configuration Notice"
            className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
          >
            <p className="font-semibold">Configuration Note</p>
            <p className="mt-1 text-xs leading-relaxed text-amber-800">
              Update <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono">src/config/firebase.js</code>{' '}
              with your Firebase project credentials to enable live writes and reads against the{' '}
              <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono">students</code> collection.
            </p>
          </aside>
        )}
      </section>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Firestore Add Form */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5 sm:p-8">
          <h2 className="text-xl font-bold text-slate-950">Submit to Firestore</h2>
          <p className="mt-1 text-sm text-slate-600">
            Creates a document in the <code className="rounded bg-slate-100 px-1 font-mono text-xs">students</code> collection.
          </p>

          <form onSubmit={handlePostData} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="fb-name" className="block text-sm font-medium text-slate-700">
                Full Name <span className="text-rose-600">*</span>
              </label>
              <input
                id="fb-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Bilal Ahmed"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="fb-email" className="block text-sm font-medium text-slate-700">
                Email Address <span className="text-rose-600">*</span>
              </label>
              <input
                id="fb-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="bilal@university.edu"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="fb-password" className="block text-sm font-medium text-slate-700">
                Account Password <span className="text-rose-600">*</span>
              </label>
              <input
                id="fb-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="fb-department" className="block text-sm font-medium text-slate-700">
                Department (Optional)
              </label>
              <input
                id="fb-department"
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g., Computer Science"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
              />
            </div>

            {statusMessage.text !== '' && (
              <div
                role="alert"
                className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                  statusMessage.type === 'error'
                    ? 'border-rose-200 bg-rose-50 text-rose-800'
                    : statusMessage.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-primary-200 bg-primary-50 text-primary-800'
                }`}
              >
                {statusMessage.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Submitting to Firestore...' : 'Save Student Record'}
            </button>
          </form>
        </section>

        {/* Firestore Fetch List */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7 sm:p-8">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-950">Stored Firestore Records</h2>
              <p className="mt-1 text-sm text-slate-600">
                Retrieve documents currently saved in the <code className="rounded bg-slate-100 px-1 font-mono text-xs">students</code> collection.
              </p>
            </div>
            <button
              type="button"
              onClick={handleFetchStudents}
              disabled={fetching}
              className="shrink-0 rounded-xl border border-primary-200 bg-primary-50 px-4 py-2.5 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {fetching ? 'Fetching...' : 'Fetch Students'}
            </button>
          </div>

          {students.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-10 text-center">
              <p className="text-base font-semibold text-slate-800">No fetched records yet</p>
              <p className="mt-1 text-sm text-slate-500">
                Click &ldquo;Fetch Students&rdquo; after configuring Firebase to display Firestore records here.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {students.map((student) => (
                <article
                  key={student.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-slate-950">{student.name ?? 'Unnamed'}</h3>
                      <span className="rounded-md bg-white px-2 py-0.5 font-mono text-xs text-slate-600 ring-1 ring-slate-200">
                        {student.id}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{student.email ?? 'No email'}</p>
                    <p className="mt-2 text-xs font-medium text-slate-700">
                      {`Department: ${student.department ?? 'General'}`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleViewDetails(student)}
                    className="mt-4 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-primary-700 ring-1 ring-slate-200 transition-colors hover:bg-primary-50"
                  >
                    View Details &rarr;
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default FirebaseForm;
