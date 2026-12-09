import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function RegisterForm() {
  const { registerUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Full name must be at least 2 characters.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!form.acceptTerms) {
      nextErrors.acceptTerms = 'You must accept the workspace terms to register.';
    }
    return nextErrors;
  };

  const updateField = (field) => (event) => {
    const value = field === 'acceptTerms' ? event.target.checked : event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setAlert({ type: 'error', message: 'Please review the errors highlighted below.' });
      return;
    }

    const result = registerUser({
      name: form.name,
      email: form.email,
      password: form.password,
    });

    if (!result.ok) {
      setAlert({ type: 'error', message: result.error });
      return;
    }

    setErrors({});
    setAlert({
      type: 'success',
      message: `Account created for ${result.user.name}! Redirecting to Home...`,
    });
    setTimeout(() => {
      navigate('/');
    }, 600);
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-md px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="text-center">
            <span className="inline-flex rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
              Create Account
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Join WebTech Studio
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Register locally with duplicate-email protection and instant session persistence.
            </p>
          </div>

          {alert && (
            <div
              role="alert"
              className={`mt-5 rounded-xl border px-4 py-3 text-sm font-medium ${
                alert.type === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-800'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800'
              }`}
            >
              {alert.message}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="register-name" className="block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={updateField('name')}
                placeholder="Jordan Lee"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
              {errors.name && <p className="mt-1 text-xs font-medium text-rose-600">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="register-email" className="block text-sm font-medium text-slate-700">
                Email Address
              </label>
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={updateField('email')}
                placeholder="jordan@example.com"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
              {errors.email && <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="register-password" className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                id="register-password"
                type="password"
                autoComplete="new-password"
                value={form.password}
                onChange={updateField('password')}
                placeholder="Minimum 6 characters"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.password}</p>
              )}
            </div>

            <div>
              <label htmlFor="register-confirm" className="block text-sm font-medium text-slate-700">
                Confirm Password
              </label>
              <input
                id="register-confirm"
                type="password"
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={updateField('confirmPassword')}
                placeholder="Re-enter password"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.confirmPassword}</p>
              )}
            </div>

            <div>
              <label htmlFor="register-terms" className="flex items-start gap-2.5 text-sm text-slate-700">
                <input
                  id="register-terms"
                  type="checkbox"
                  checked={form.acceptTerms}
                  onChange={updateField('acceptTerms')}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-primary-700 focus:ring-primary-500"
                />
                <span>I agree to store my demo profile locally in this browser&apos;s storage.</span>
              </label>
              {errors.acceptTerms && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.acceptTerms}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-primary-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-800"
            >
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-primary-700 hover:underline">
              Sign in instead
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default RegisterForm;
