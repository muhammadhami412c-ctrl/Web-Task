import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DEMO_USER } from '../../data/siteData';

function LoginForm() {
  const { currentUser, isAuthenticated, loginUser, logoutUser } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [alert, setAlert] = useState(null);

  const validate = () => {
    const errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Enter a valid email address.';
    }
    if (!password || password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }
    return errors;
  };

  const handleFillDemo = () => {
    setEmail(DEMO_USER.email);
    setPassword(DEMO_USER.password);
    setFieldErrors({});
    setAlert({
      type: 'info',
      message: `Demo credentials filled for ${DEMO_USER.name}. Click Sign In to continue.`,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setAlert({ type: 'error', message: 'Please fix the highlighted fields below.' });
      return;
    }

    const result = loginUser({ email, password });
    if (!result.ok) {
      setAlert({ type: 'error', message: result.error });
      return;
    }

    setFieldErrors({});
    setAlert({
      type: 'success',
      message: `Signed in as ${result.user.name}. Redirecting to Home...`,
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
              Account Access
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Sign in to WebTech Studio
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Use your registered account or fill the demo credentials with one click.
            </p>
          </div>

          {isAuthenticated && currentUser && (
            <div className="mt-6 rounded-2xl border border-primary-200 bg-primary-50 p-4 text-sm text-primary-950">
              <p className="font-semibold">Currently signed in as {currentUser.name}</p>
              <p className="mt-0.5 text-xs text-primary-800">{currentUser.email}</p>
              <div className="mt-3 flex gap-2">
                <Link
                  to="/"
                  className="rounded-lg bg-primary-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-800"
                >
                  Go Home
                </Link>
                <button
                  type="button"
                  onClick={logoutUser}
                  className="rounded-lg border border-primary-300 bg-white px-3 py-1.5 text-xs font-semibold text-primary-800 hover:bg-primary-100"
                >
                  Sign Out
                </button>
              </div>
            </div>
          )}

          {alert && (
            <div
              role="alert"
              className={`mt-5 rounded-xl border px-4 py-3 text-sm font-medium ${
                alert.type === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-800'
                  : alert.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-primary-200 bg-primary-50 text-primary-900'
              }`}
            >
              {alert.message}
            </div>
          )}

          <div className="mt-5">
            <button
              type="button"
              onClick={handleFillDemo}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary-300 bg-primary-50 px-4 py-2.5 text-sm font-semibold text-primary-800 transition-colors hover:bg-primary-100"
            >
              <span>Fill Demo User ({DEMO_USER.email})</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }));
                }}
                placeholder="alex@webtech.dev"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
              {fieldErrors.email && (
                <p className="mt-1 text-xs font-medium text-rose-600">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: '' }));
                  }}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-300 py-2.5 pl-3.5 pr-16 text-sm text-slate-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-2 my-1.5 rounded-lg px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="mt-1 text-xs font-medium text-rose-600">{fieldErrors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-primary-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-800"
            >
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to WebTech Studio?{' '}
            <Link to="/register" className="font-semibold text-primary-700 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default LoginForm;
