import { useState } from 'react';
import { CONTACT_STORAGE_KEY } from '../../data/siteData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function readSubmissions() {
  try {
    const raw = localStorage.getItem(CONTACT_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function ContactFormSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [submissionCount, setSubmissionCount] = useState(() => readSubmissions().length);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters long.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    const payload = {
      id: `msg-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
      let deliveryMode = 'localStorage';

      if (formspreeEndpoint) {
        const response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`Form endpoint returned HTTP ${response.status}`);
        }
        deliveryMode = 'Formspree';
      } else {
        await new Promise((resolve) => setTimeout(resolve, 250));
        const existing = readSubmissions();
        const updated = [payload, ...existing];
        localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(updated));
        setSubmissionCount(updated.length);
      }

      setSubmittedRecord({ ...payload, deliveryMode });
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? `Unable to deliver message: ${error.message}`
          : 'Unable to deliver message. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          {submittedRecord ? (
            <div role="status" className="space-y-6">
              <div className="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                  <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <div>
                  <h2 className="text-lg font-bold text-emerald-950">Message received</h2>
                  <p className="mt-1 text-sm text-emerald-800">
                    Your inquiry was processed via <strong>{submittedRecord.deliveryMode}</strong>.
                    {submittedRecord.deliveryMode === 'localStorage' &&
                      ` (${submissionCount} total stored in ${CONTACT_STORAGE_KEY}).`}
                  </p>
                </div>
              </div>

              <dl className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Name</dt>
                  <dd className="mt-1 text-sm font-medium text-slate-900">{submittedRecord.name}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</dt>
                  <dd className="mt-1 text-sm font-medium text-slate-900">{submittedRecord.email}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Subject</dt>
                  <dd className="mt-1 text-sm font-medium text-slate-900">{submittedRecord.subject}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Message</dt>
                  <dd className="mt-1 whitespace-pre-line text-sm text-slate-700">{submittedRecord.message}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                className="rounded-xl bg-primary-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-800"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Send us a direct message</h2>
                <p className="mt-1 text-sm text-slate-600">
                  All fields are validated inline before submission.
                </p>
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
                >
                  {submitError}
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  />
                  {errors.name && <p className="mt-1 text-xs font-medium text-rose-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="alex@webtech.dev"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  />
                  {errors.email && <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Question about React Router or Tailwind theme"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
                />
                {errors.subject && <p className="mt-1 text-xs font-medium text-rose-600">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Share details about your question or feedback..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
                />
                {errors.message && <p className="mt-1 text-xs font-medium text-rose-600">{errors.message}</p>}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-500">
                  {import.meta.env.VITE_FORMSPREE_ENDPOINT
                    ? 'Connected to Formspree endpoint.'
                    : `Local fallback active (${submissionCount} saved locally).`}
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-primary-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContactFormSection;
