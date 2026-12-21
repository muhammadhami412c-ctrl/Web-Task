import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CrudManager from './pages/CrudManager';
import ApiExplorer from './pages/ApiExplorer';
import FirebaseForm from './pages/FirebaseForm';
import Details from './pages/Details';
import Login from './pages/Login';
import Register from './pages/Register';

const NotFoundPage = () => {
  useEffect(() => {
    document.title = 'Page Not Found | WebTask Studio';
  }, []);

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <span className="rounded-full bg-primary-50 px-3.5 py-1 text-xs font-semibold text-primary-700">
        404 &bull; Route Not Found
      </span>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 text-base text-slate-600">
        The URL you visited doesn&apos;t match any route in this Single Page Application.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-xl bg-primary-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-800"
      >
        Back to Home
      </Link>
    </section>
  );
};

const App = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/crud" element={<CrudManager />} />
          <Route path="/api" element={<ApiExplorer />} />
          <Route path="/firebase" element={<FirebaseForm />} />
          <Route path="/details" element={<Details />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
