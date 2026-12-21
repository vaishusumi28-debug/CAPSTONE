# SHE RISE – Women Support & Awareness Portal

A full-stack MERN application for discovering verified information about women's rights, government schemes, helplines, and support organizations. Visitors can browse/search resources without signing in. An administrator can sign in and manage resources.

## Stack
- React + Vite, React Router, Lucide React
- Node.js, Express, MongoDB Atlas, Mongoose
- JWT authentication and bcryptjs password hashing
- Plain CSS with responsive glassmorphism and scroll-reveal effects

## Project structure
- `client/` – React frontend
- `server/` – Express API, Mongoose models, auth middleware, seed script

## Setup

### 1. Requirements
Install Node.js LTS, npm, Git, and MongoDB Atlas (or local MongoDB).

### 2. Backend
```bash
cd server
npm install
cp .env.example .env
```
Set `MONGO_URI`, `JWT_SECRET`, `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `server/.env`.

Create the first admin:
```bash
npm run seed:admin
```
Start API:
```bash
npm run dev
```
API runs at `http://localhost:5000`.

### 3. Frontend
In another terminal:
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
Frontend runs at `http://localhost:5173`.

## Environment variables

### server/.env
- `PORT` – API port
- `MONGO_URI` – MongoDB connection string
- `JWT_SECRET` – long random secret
- `JWT_EXPIRES_IN` – token lifetime
- `CLIENT_URL` – frontend origin
- `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` – initial admin seed values

### client/.env
- `VITE_API_URL` – backend base URL, e.g. `http://localhost:5000/api`

Never commit real `.env` files. The `.env.example` files contain placeholders only.

## API endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Admin token |
| GET | `/api/resources` | Public; supports `?search=` and `?category=` |
| GET | `/api/resources/:id` | Public |
| POST | `/api/resources` | Admin token |
| PUT | `/api/resources/:id` | Admin token |
| DELETE | `/api/resources/:id` | Admin token |

Protected endpoints require `Authorization: Bearer <JWT>`.

## Test admin login
Use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` values that you configure in your local `server/.env`. Do not publish real credentials in the public repository or README.

## Sample data and responsible verification
The seed script adds eight clearly labelled demo records. Before publishing real helpline numbers, scheme eligibility, or organization details, replace demo entries with information checked directly against official government or organization websites. Do not treat AI-generated contact information as verified.

## AI-assisted development record
Example prompts used:
1. “Create a Mongoose resource schema with enum category validation and optional URL validation.” Checked schema constraints and tested invalid payloads.
2. “Build protected Express CRUD routes using JWT middleware.” Reviewed authorization checks and tested public/admin access in Postman.
3. “Create a responsive React resource directory with search and category filters.” Checked filtering behavior on desktop and mobile and corrected edge cases.

## Deployment
- Deploy the backend to a Node-compatible host and set server environment variables there.
- Create a MongoDB Atlas database and allow the hosting service to connect.
- Deploy `client/` as a static Vite site. Set `VITE_API_URL` to the deployed backend URL plus `/api`.
- Configure `CLIENT_URL` on the backend to the deployed frontend origin.
- Add SPA rewrite rules so React Router routes resolve to `index.html`.

## Screenshots
Capture: Home, Resources list, Resource details, Admin dashboard, Add resource form. Keep screenshots in a `screenshots/` folder before submission.
