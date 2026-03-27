# 🛡️ GovIntegrity Portal

A modern, secure **Government Complaint Portal** that empowers citizens to report professional misconduct by public servants — anonymously or with identity — directly to the relevant oversight authorities.

Built with **React 19** and **Vite**, this single-page application features a premium dark-themed UI, user authentication, a multi-step complaint form, and a real-time status dashboard.

---

## ✨ Features

- **User Authentication** — Register, log in, and manage your profile securely (stored in `localStorage`)
- **Multi-Step Complaint Form** — 3-step guided form covering incident details, employee information, and evidence upload
- **Anonymous Submissions** — Optionally hide your identity while still being able to track your complaint
- **Unique Tracking ID** — Every submission generates a unique `GOV-XXXXXX` tracking code
- **Status Dashboard** — View all submitted complaints and their current status (Under Review / In Progress / Resolved)
- **Protected Routes** — Submit and Track pages require authentication
- **Responsive Design** — Fully mobile-friendly layout with animated hamburger menu
- **Glassmorphism UI** — Modern dark theme with gradient accents, smooth animations, and micro-interactions

---

## 📸 Pages Overview

| Page | Route | Description |
|---|---|---|
| Home | `/` | Landing page with features overview and call-to-action |
| Login | `/login` | User sign-in page |
| Register | `/register` | New user registration |
| File a Report | `/submit` | 3-step complaint submission form *(protected)* |
| Track Status | `/track` | Dashboard to view submitted complaints *(protected)* |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/gov-complaint-portal.git

# 2. Navigate to the project directory
cd gov-complaint-portal

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

The optimized output will be in the `dist/` folder.

---

## 🗂️ Project Structure

```
gov-complaint-portal/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   └── ProtectedRoute.jsx   # Auth guard for private routes
│   ├── context/
│   │   └── AuthContext.jsx      # Global authentication state
│   ├── pages/
│   │   ├── Home.jsx             # Landing page
│   │   ├── Login.jsx            # Sign-in page
│   │   ├── Register.jsx         # Registration page
│   │   ├── SubmitComplaint.jsx  # Multi-step complaint form
│   │   └── StatusDashboard.jsx  # Complaint tracking dashboard
│   ├── App.jsx                  # Root component, routing & navbar
│   ├── main.jsx                 # Application entry point
│   ├── index.css                # Global design system & CSS variables
│   └── App.css                  # Component-level styles
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [Vite 7](https://vite.dev/) | Build tool & dev server |
| [React Router DOM v7](https://reactrouter.com/) | Client-side routing |
| [Lucide React](https://lucide.dev/) | Icon library |
| Vanilla CSS | Styling & animations |
| `localStorage` | Client-side data persistence |

---

## 📋 Complaint Categories

Citizens can report the following types of misconduct:

- **Professional Misconduct** — Abuse of authority or office
- **Demand for Bribe** — Corruption and bribery
- **Dereliction of Duty** — Negligence or failure to perform duties
- **Harassment / Abuse** — Verbal, physical, or psychological abuse
- **Other** — Any other form of misconduct

---

## ⚠️ Important Notes

> **Data Storage:** This project currently uses `localStorage` for all data persistence (users, complaints). It is intended as a **frontend prototype/demo**. For production deployment, a proper backend with a database and encrypted storage is required.

> **Evidence Upload:** The file upload UI is present but the actual upload functionality is a placeholder (`UI only`). Backend integration is needed to handle file storage.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">
  Made with ❤️ for government accountability and citizen empowerment.
</div>
