import { useEffect, useState } from 'react';
import {
  CRUD_CATEGORIES,
  CRUD_LEVELS,
  CRUD_STORAGE_KEY,
  INITIAL_CRUD_ITEMS,
} from '../../data/siteData';

function loadInitialNotes() {
  try {
    const raw = localStorage.getItem(CRUD_STORAGE_KEY);
    if (!raw) return INITIAL_CRUD_ITEMS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_CRUD_ITEMS;
  } catch {
    return INITIAL_CRUD_ITEMS;
  }
}

const EMPTY_FORM = {
  title: '',
  category: CRUD_CATEGORIES[0],
  level: CRUD_LEVELS[0],
  summary: '',
};

function CrudManager() {
  const [notes, setNotes] = useState(() => loadInitialNotes());
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [feedback, setFeedback] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(EMPTY_FORM);
  const [editError, setEditError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CRUD_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota issues
    }
  }, [notes]);

  const validateNote = (values) => {
    const errors = {};
    if (!values.title.trim() || values.title.trim().length < 3) {
      errors.title = 'Title must be at least 3 characters.';
    }
    if (!values.summary.trim() || values.summary.trim().length < 10) {
      errors.summary = 'Summary must be at least 10 characters.';
    }
    return errors;
  };

  const handleCreate = (event) => {
    event.preventDefault();
    const errors = validateNote(formState);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const newNote = {
      id: `note-${Date.now()}`,
      title: formState.title.trim(),
      category: formState.category,
      level: formState.level,
      summary: formState.summary.trim(),
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    setNotes((prev) => [newNote, ...prev]);
    setFormState(EMPTY_FORM);
    setFormErrors({});
    setFeedback(`Added "${newNote.title}" to study notes.`);
  };

  const handleStartEdit = (note) => {
    setEditingId(note.id);
    setEditForm({
      title: note.title,
      category: note.category,
      level: note.level,
      summary: note.summary,
    });
    setEditError('');
  };

  const handleSaveEdit = (id) => {
    const errors = validateNote(editForm);
    if (Object.keys(errors).length > 0) {
      setEditError(errors.title || errors.summary);
      return;
    }

    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? {
              ...note,
              title: editForm.title.trim(),
              category: editForm.category,
              level: editForm.level,
              summary: editForm.summary.trim(),
              updatedAt: new Date().toISOString().slice(0, 10),
            }
          : note,
      ),
    );
    setEditingId(null);
    setEditError('');
    setFeedback(`Updated "${editForm.title.trim()}".`);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditError('');
  };

  const handleDelete = (id, title) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
    if (editingId === id) {
      setEditingId(null);
    }
    setFeedback(`Deleted "${title}".`);
  };

  const handleResetDefaults = () => {
    setNotes(INITIAL_CRUD_ITEMS);
    setSearchQuery('');
    setFilterCategory('All');
    setEditingId(null);
    setEditError('');
    setFeedback('Restored default Web Technologies study notes.');
  };

  const filteredNotes = notes.filter((note) => {
    const matchesCategory = filterCategory === 'All' || note.category === filterCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      note.title.toLowerCase().includes(query) ||
      note.summary.toLowerCase().includes(query) ||
      note.level.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  return (
    <section id="study-notes-crud" className="border-y border-slate-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-700">
              Interactive CRUD &bull; Synced to localStorage
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              WebTech Study Notes Manager
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600">
              Create, search, filter, edit inline, delete, or reset notes. Changes persist across
              reloads via <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">{CRUD_STORAGE_KEY}</code>.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetDefaults}
            className="self-start rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 sm:self-auto"
          >
            Reset Defaults
          </button>
        </div>

        {feedback && (
          <div
            role="status"
            className="mt-6 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
          >
            <span>{feedback}</span>
            <button
              type="button"
              onClick={() => setFeedback('')}
              className="ml-4 text-xs font-semibold text-emerald-700 underline hover:text-emerald-900"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Create Note Form */}
          <aside className="lg:col-span-4">
            <form
              onSubmit={handleCreate}
              noValidate
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold text-slate-900">Add New Study Note</h3>
              <p className="mt-1 text-xs text-slate-500">All fields are validated before saving.</p>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="crud-title" className="block text-sm font-medium text-slate-700">
                    Note Title
                  </label>
                  <input
                    id="crud-title"
                    type="text"
                    value={formState.title}
                    onChange={(e) => {
                      setFormState((prev) => ({ ...prev, title: e.target.value }));
                      if (formErrors.title) setFormErrors((prev) => ({ ...prev, title: '' }));
                    }}
                    placeholder="e.g. Custom React Hooks"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  />
                  {formErrors.title && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{formErrors.title}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="crud-category" className="block text-sm font-medium text-slate-700">
                      Category
                    </label>
                    <select
                      id="crud-category"
                      value={formState.category}
                      onChange={(e) => setFormState((prev) => ({ ...prev, category: e.target.value }))}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
                    >
                      {CRUD_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="crud-level" className="block text-sm font-medium text-slate-700">
                      Difficulty
                    </label>
                    <select
                      id="crud-level"
                      value={formState.level}
                      onChange={(e) => setFormState((prev) => ({ ...prev, level: e.target.value }))}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
                    >
                      {CRUD_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="crud-summary" className="block text-sm font-medium text-slate-700">
                    Summary
                  </label>
                  <textarea
                    id="crud-summary"
                    rows={3}
                    value={formState.summary}
                    onChange={(e) => {
                      setFormState((prev) => ({ ...prev, summary: e.target.value }));
                      if (formErrors.summary) setFormErrors((prev) => ({ ...prev, summary: '' }));
                    }}
                    placeholder="Key takeaway, syntax pattern, or implementation note..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  />
                  {formErrors.summary && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{formErrors.summary}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-primary-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-800"
                >
                  Save Note
                </button>
              </div>
            </form>
          </aside>

          {/* Read / Filter / Update / Delete List */}
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <label htmlFor="crud-search" className="sr-only">
                  Search study notes
                </label>
                <input
                  id="crud-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search notes by title, summary, or level..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
                />
              </div>

              <div className="flex items-center gap-3">
                <label htmlFor="crud-filter" className="sr-only">
                  Filter by category
                </label>
                <select
                  id="crud-filter"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
                >
                  <option value="All">All Categories</option>
                  {CRUD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <span className="whitespace-nowrap text-xs font-semibold text-slate-600">
                  {filteredNotes.length} of {notes.length}
                </span>
              </div>
            </div>

            {filteredNotes.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
                <p className="text-base font-semibold text-slate-800">No matching study notes found</p>
                <p className="mt-1 text-sm text-slate-500">
                  Adjust your search query, clear filters, or add a new note on the left.
                </p>
                <div className="mt-4 flex justify-center gap-3">
                  {(searchQuery || filterCategory !== 'All') && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setFilterCategory('All');
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      Clear Filters
                    </button>
                  )}
                  {notes.length === 0 && (
                    <button
                      type="button"
                      onClick={handleResetDefaults}
                      className="rounded-lg bg-primary-700 px-4 py-2 text-xs font-semibold text-white hover:bg-primary-800"
                    >
                      Restore Default Notes
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {filteredNotes.map((note) => {
                  const isEditing = editingId === note.id;

                  return (
                    <article
                      key={note.id}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      {isEditing ? (
                        <div className="space-y-3">
                          <div>
                            <label htmlFor={`edit-title-${note.id}`} className="block text-xs font-semibold text-slate-600">
                              Title
                            </label>
                            <input
                              id={`edit-title-${note.id}`}
                              type="text"
                              value={editForm.title}
                              onChange={(e) => setEditForm((prev) => ({ ...prev, title: e.target.value }))}
                              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-primary-600 focus:outline-none"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <select
                              aria-label="Edit category"
                              value={editForm.category}
                              onChange={(e) => setEditForm((prev) => ({ ...prev, category: e.target.value }))}
                              className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs focus:border-primary-600 focus:outline-none"
                            >
                              {CRUD_CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>

                            <select
                              aria-label="Edit level"
                              value={editForm.level}
                              onChange={(e) => setEditForm((prev) => ({ ...prev, level: e.target.value }))}
                              className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs focus:border-primary-600 focus:outline-none"
                            >
                              {CRUD_LEVELS.map((lvl) => (
                                <option key={lvl} value={lvl}>
                                  {lvl}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label htmlFor={`edit-summary-${note.id}`} className="block text-xs font-semibold text-slate-600">
                              Summary
                            </label>
                            <textarea
                              id={`edit-summary-${note.id}`}
                              rows={3}
                              value={editForm.summary}
                              onChange={(e) => setEditForm((prev) => ({ ...prev, summary: e.target.value }))}
                              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-primary-600 focus:outline-none"
                            />
                          </div>

                          {editError && <p className="text-xs font-medium text-rose-600">{editError}</p>}

                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => handleSaveEdit(note.id)}
                              className="rounded-lg bg-primary-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-primary-800"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={handleCancelEdit}
                              className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary-700">
                                {note.category}
                              </span>
                              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                                {note.level}
                              </span>
                            </div>

                            <h3 className="mt-3 text-base font-bold text-slate-900">{note.title}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{note.summary}</p>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                            <span className="text-xs text-slate-400">Updated {note.updatedAt}</span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleStartEdit(note)}
                                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(note.id, note.title)}
                                className="rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CrudManager;
