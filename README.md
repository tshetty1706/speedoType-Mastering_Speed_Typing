# SpeedoType

A racing-inspired typing speed and accuracy practice web application built with the MERN stack.

## Project Structure

```text                
Project8/
├── Frontend/   
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   │   ├── HeroLight.png
│   │   │   └── HeroDark.png
│   │   ├── components/
│   │   │   ├── FooterBanner.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── StatsStrip.jsx
│   │   │   ├── ThemeToggle.jsx
│   │   │   ├── TrackCard.jsx
│   │   │   └── TypingTracks.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── pages/
│   │   │   ├── About.jsx
│   │   │   ├── Garage.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Stats.jsx
│   │   │   └── TypingTest.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── Backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── statsController.js
│   │   └── tracksController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── TypingResult.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── statsRoutes.js
│   │   └── tracksRoutes.js
│   ├── services/
│   │   └── tokenService.js
│   ├── .env.example
│   ├── .gitignore
│   ├── app.js
│   ├── package.json
│   └── server.js
└── README.md
```

## Setup

### 1. Environment Variables
Copy `Backend/.env.example` to `Backend/.env` and fill in your credentials:
- `MONGO_URI`
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`
- `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET`

### 2. Run Backend
```bash
cd Backend
npm install
npm run dev
```
Runs on `http://localhost:5000`.

### 3. Run Frontend
```bash
cd Frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`.

## API Endpoints

- `GET /api/health` — Health check
- `GET /api/auth/google` — Start Google OAuth 2.0 login
- `GET /api/auth/google/callback` — Google OAuth callback
- `POST /api/auth/logout` — Clear auth cookies
- `GET /api/auth/me` — Get authenticated user profile
- `GET /api/stats` — Get user typing stats
- `GET /api/tracks` — Get available typing tracks
