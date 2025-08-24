# React SaaS Boilerplate — Frontend

A production-ready React starter wired to a backend API. It ships with:
- Landing page
- Login
- Signup
- Logout
- Subscribe to a paid plan (Stripe Checkout)
- Protected “App” area available only to authenticated and subscribed users

The code emphasizes clean structure, Axios for API calls, React Router for routing, and Context for auth/subscription state.

## 🧱 Tech Stack
- React + Vite (or CRA)
- React Router v6+
- Axios (HTTP)
- Context API (+ hooks) for session/subscription state
- Tailwind CSS
- Stripe Checkout (frontend integration)

## ✅ Features
- User Management
  - signup
  - login
  - logout
- Checkout session creation with Stripe
- Marketing - Landing Page

## 🧪 Getting Started
1. Clone the repo
   ```sh
   git clone https://github.com/anandxrfeu/react-saas-boilerplate.git
   ```

2. Install NPM packages
   ```sh
   npm install
   ```

4. Configure environment variables

5. Ensure you have backend running

6. Run locally
   ```sh
   npm run dev
   ```
   Server runs on http://localhost:5173


## 📁 Folder Structure
   ```sh
├── public/                 # static assets served as-is (favicon, icons, manifest)
├── src/                    # application source
│   ├── api/                # API client modules (auth, billing, etc.)
│   ├── assets/             # images, logos, fonts
│   ├── components/         # reusable UI components
│   ├── context/            # React Context providers (e.g., Auth)
│   ├── layouts/            # shared page shells and wrappers
│   ├── pages/              # route pages (Landing, Login, Signup, Dashboard, Subscribe)
│   └── routes/             # router configuration and guards
├── index.html                 # Vite entry HTML
├── .env                       # VITE_API_BASE_URL, VITE_STRIPE_PUBLISHABLE_KEY, etc.
├── postcss.config.js          # Tailwind/PostCSS pipeline
├── tailwind.config.js
├── vite.config.js
└── README.md
   ```

## 🚧 Roadmap
This boilerplate lays the foundation for most user based apps, and is currently functionally generic.
Planned extensions include:
- User management - forgot password, email verification
- Add tests


## Contact d
* Anand Chelvan - [@anandxrfeu](https://twitter.com/anandxrfeu)
