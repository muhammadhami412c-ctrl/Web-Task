# WebTech Studio — React + Vite + Tailwind CSS SPA

A 5-page Single Page Application (SPA) built with **React**, **Vite**, **Tailwind CSS v4**, and **React Router v7**. Every route, form, CRUD action, and authentication handler works end-to-end with `localStorage` persistence and semantic HTML5 landmarks.

## Features & Routes

- **`/` (Home)**: Two-column `Hero`, live category-filtered `Featured` cards, `CrudManager` (Create, Read/Search/Filter, Inline Edit, Delete, Reset Defaults synced to `webtech_study_notes`), `Testimonials`, and interactive `Faq` accordion.
- **`/about` (About)**: `AboutHero`, `MissionAndStats`, `TeamSection`, and `CtaBanner`.
- **`/contact` (Contact)**: `ContactHero`, `ContactInfoCards`, and `ContactFormSection` with inline validation, optional `VITE_FORMSPREE_ENDPOINT` JSON POST, `localStorage` fallback (`webtech_contact_submissions`), confirmation summary, and reset action.
- **`/login` (Sign In)**: Email/password validation, show/hide password toggle, 1-click **Fill Demo User** (`alex@webtech.dev`), and session persistence via `AuthContext`.
- **`/register` (Sign Up)**: Full name, email, password, confirm password, terms checkbox, duplicate-email check, and automatic sign-in.
- **`*` (Fallback)**: Graceful 404 page with a `<Link to="/">` button back to Home.

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   └── layouts/
│   │       ├── Navbar.jsx
│   │       └── Footer.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── data/
│   │   └── siteData.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── views/
│   │   ├── home/
│   │   │   ├── Hero.jsx
│   │   │   ├── Featured.jsx
│   │   │   ├── CrudManager.jsx
│   │   │   ├── Testimonials.jsx
│   │   │   └── Faq.jsx
│   │   ├── about/
│   │   │   ├── AboutHero.jsx
│   │   │   ├── MissionAndStats.jsx
│   │   │   └── TeamSection.jsx
│   │   ├── contact/
│   │   │   ├── ContactHero.jsx
│   │   │   ├── ContactInfoCards.jsx
│   │   │   └── ContactFormSection.jsx
│   │   ├── auth/
│   │   │   ├── LoginForm.jsx
│   │   │   └── RegisterForm.jsx
│   │   └── shared/
│   │       └── CtaBanner.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── index.html
└── README.md
```

## Setup & Development

1. Install dependencies:

```bash
npm install
```

2. (Optional) Configure environment variables:

```bash
cp .env.example .env
```

3. Start the Vite development server:

```bash
npm run dev
```

4. Build and lint for production:

```bash
npm run build
npx eslint src
```

5. Preview the production bundle locally:

```bash
npm run preview
```

## Git & GitHub Pages Deployment

1. Initialize or push to your GitHub repository:

```bash
git init
git add .
git commit -m "Build 5-page React SPA with Vite, Tailwind CSS, and React Router"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

2. For **GitHub Pages** project sites (`https://<your-username>.github.io/<your-repo>/`), set `base: '/<your-repo>/'` in `vite.config.js` (and `basename="/<your-repo>"` on `<BrowserRouter>` in `src/main.jsx`), then publish `dist/` with `gh-pages`:

```bash
npm install -D gh-pages
npm run build
npx gh-pages -d dist
```
