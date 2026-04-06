# 🎾 Cary Local Tennis Club

A full-stack web application for managing the Cary Local Tennis Club community in Cary, NC.

## Features

- **Home** – Landing page with club info and quick navigation
- **Events** – Upcoming tournaments, clinics, and social events
- **Membership** – Plan comparison (Basic/Premium/Family) with FAQ
- **Gallery** – Photo gallery with category filters and lightbox
- **Player Availability** – Calendar-based availability tracking
- **Play Groups** – Weekly group schedule display
- **Organizer Dashboard** – Password-protected admin panel with:
  - CSV player import with duplicate detection
  - Availability overview calendar
  - Group formation tool
  - SMS messaging (Twilio integration / simulation mode)
- **Interest Form** – New member registration
- **Contact** – Contact form and club info

## Tech Stack

### Frontend
- React (Create React App)
- Tailwind CSS
- React Router DOM
- PapaParse (CSV parsing)
- Axios

### Backend
- Node.js + Express
- CORS, dotenv, multer
- Twilio (optional SMS)

## Getting Started

### Prerequisites
- Node.js v16+
- npm v7+

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

### Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your settings
npm install
npm run dev
```

### Build for Production

```bash
cd frontend
npm run build
```

## Environment Variables

Copy `backend/.env.example` to `backend/.env` and configure:

| Variable | Description |
|----------|-------------|
| `PORT` | Backend port (default: 5000) |
| `TWILIO_ACCOUNT_SID` | Twilio account SID (optional) |
| `TWILIO_AUTH_TOKEN` | Twilio auth token (optional) |
| `TWILIO_PHONE_NUMBER` | Twilio phone number (optional) |
| `ORGANIZER_PHONE` | Organizer's phone for notifications |

## Organizer Access

Navigate to `/organizer` and use password: `organizer123`

## CSV Import Format

Upload CSV files with these columns:
- `name` (or `Name`, `NAME`)
- `phone` (or `Phone`, `PHONE`, `mobile`)
- `email` (optional)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET/POST | `/api/players` | Player management |
| POST | `/api/players/import` | CSV import |
| GET/POST | `/api/availability` | Availability |
| GET/POST | `/api/groups` | Group management |
| POST | `/api/messages/send` | Send SMS |
| POST | `/api/messages/bulk` | Bulk SMS |
| GET/POST | `/api/interest` | Interest submissions |

## License

MIT
