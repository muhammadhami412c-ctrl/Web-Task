import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const STORAGE_KEY = 'webtask_crud_students';

const DEFAULT_ITEMS = [
  {
    id: 'stu-101',
    name: 'Amina Tariq',
    email: 'amina.tariq@example.edu',
    course: 'Full-Stack React & Vite',
    status: 'Active',
  },
  {
    id: 'stu-102',
    name: 'Liam Chen',
    email: 'liam.chen@example.edu',
    course: 'Cloud Databases & Firestore',
    status: 'Completed',
  },
  {
    id: 'stu-103',
    name: 'Sofia Martinez',
    email: 'sofia.martinez@example.edu',
    course: 'Modern UI Engineering',
    status: 'Active',
  },
];

const loadSavedItems = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return DEFAULT_ITEMS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_ITEMS;
  } catch {
    return DEFAULT_ITEMS;
  }
};

const CrudManager = () => {
  const navigate = useNavigate();

  const [items, setItems] = useState(loadSavedItems);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const [status, setStatus] = useState('Active');
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  useEffect(() => {
    document.title = 'CRUD Manager | WebTask Studio';
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown storage error';
      console.error(`Unable to persist records to localStorage: ${message}`);
    }
  }, [items]);

  const resetForm = () => {
    setName('');
    setEmail('');
    setCourse('');
    setStatus('Active');
    setEditingId(null);
  };

  const validateFields = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedCourse = course.trim();

    if (trimmedName === '' || trimmedEmail === '' || trimmedCourse === '') {
      setFeedback({
        type: 'error',
        message: 'Please provide student name, email, and course.',
      });
      return null;
    }

    if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return null;
    }

    return {
      name: trimmedName,
      email: trimmedEmail,
      course: trimmedCourse,
      status,
    };
  };

  const handleCreate = (e) => {
    e.preventDefault();
    const valid = validateFields();
    if (valid === null) {
      return;
    }

    const newItem = {
      id: `stu-${Date.now()}`,
      ...valid,
    };

    setItems((prevItems) => [newItem, ...prevItems]);
    resetForm();
    setFeedback({
      type: 'success',
      message: `Added "${newItem.name}" to localStorage records.`,
    });
  };

  const handleEditSelect = (item) => {
    setEditingId(item.id);
    setName(item.name);
    setEmail(item.email);
    setCourse(item.course);
    setStatus(item.status);
    setFeedback({
      type: 'info',
      message: `Editing record "${item.name}". Update fields and save changes.`,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const valid = validateFields();
    if (valid === null) {
      return;
    }

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === editingId ? { ...item, ...valid } : item,
      ),
    );
    resetForm();
    setFeedback({
      type: 'success',
      message: `Updated record "${valid.name}" successfully.`,
    });
  };

  const handleDelete = (id, itemName) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
    if (editingId === id) {
      resetForm();
    }
    setFeedback({
      type: 'info',
      message: `Deleted record "${itemName}".`,
    });
  };

  const handleCancelEdit = () => {
    resetForm();
    setFeedback({ type: '', message: '' });
  };

  const handleViewDetails = (item) => {
    navigate(`/details/${item.id}`, {
      state: { item, source: 'crud' },
    });
  };

  const normalizedQuery = searchTerm.trim().toLowerCase();
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      normalizedQuery === '' ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.email.toLowerCase().includes(normalizedQuery);

    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const activeCount = items.filter((item) => item.status === 'Active').length;
  const completedCount = items.filter((item) => item.status === 'Completed').length;

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
            LocalStorage Persistence
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
            Student CRUD Manager
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Create, edit, search, and filter records stored in{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
              {STORAGE_KEY}
            </code>
            .
          </p>
        </div>

        <dl className="flex flex-wrap gap-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-center">
            <dt className="text-xs font-medium text-slate-500">Total</dt>
            <dd className="text-xl font-bold text-slate-900">{items.length}</dd>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-center">
            <dt className="text-xs font-medium text-emerald-700">Active</dt>
            <dd className="text-xl font-bold text-emerald-900">{activeCount}</dd>
          </div>
          <div className="rounded-2xl border border-primary-200 bg-primary-50 px-4 py-2.5 text-center">
            <dt className="text-xs font-medium text-primary-700">Completed</dt>
            <dd className="text-xl font-bold text-primary-900">{completedCount}</dd>
          </div>
        </dl>
      </section>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Create / Update Form */}
        <aside className="lg:col-span-4">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-bold text-slate-950">
              {editingId !== null ? 'Edit Student Record' : 'Add New Student'}
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              {editingId !== null
                ? `Updating ID: ${editingId}`
                : 'Fill in the fields below to add a record.'}
            </p>

            <form
              onSubmit={editingId !== null ? handleUpdate : handleCreate}
              noValidate
              className="mt-5 space-y-4"
            >
              <div>
                <label htmlFor="crud-name" className="block text-sm font-medium text-slate-700">
                  Student Name
                </label>
                <input
                  id="crud-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Zara Khan"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="crud-email" className="block text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  id="crud-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="zara.khan@example.edu"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="crud-course" className="block text-sm font-medium text-slate-700">
                  Course / Track
                </label>
                <input
                  id="crud-course"
                  type="text"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  placeholder="e.g., Full-Stack React"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="crud-status" className="block text-sm font-medium text-slate-700">
                  Enrollment Status
                </label>
                <select
                  id="crud-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              {feedback.message !== '' && (
                <div
                  role="status"
                  className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                    feedback.type === 'error'
                      ? 'border-rose-200 bg-rose-50 text-rose-700'
                      : feedback.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-primary-200 bg-primary-50 text-primary-800'
                  }`}
                >
                  {feedback.message}
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-700"
                >
                  {editingId !== null ? 'Save Changes' : 'Add Record'}
                </button>
                {editingId !== null && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>
        </aside>

        {/* Search, Filter & Records List */}
        <section className="space-y-4 lg:col-span-8">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <label htmlFor="crud-search" className="sr-only">
                Search students by name or email
              </label>
              <input
                id="crud-search"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name or email..."
                className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              {['All', 'Active', 'Completed'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setStatusFilter(option)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    statusFilter === option
                      ? 'bg-primary-600 text-white shadow-2xs'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-base font-semibold text-slate-800">No matching records found</p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing your search query or switching the status filter.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-bold text-slate-950">{item.name}</h3>
                        <p className="text-xs text-slate-500">{item.email}</p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          item.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-primary-100 text-primary-800'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700">
                      {`Course: ${item.course}`}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => handleViewDetails(item)}
                      className="rounded-lg bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-700 transition-colors hover:bg-primary-100"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEditSelect(item)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.name)}
                      className="ml-auto rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default CrudManager;
