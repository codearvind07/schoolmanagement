# School Management Project (Next.js + Node.js + MongoDB)

This project is a starter school management platform inspired by the reference design at `avp.schoolaxis.in/login`.

## Tech Stack
- **Frontend:** Next.js 14 (App Router)
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)

## Project Structure
- `frontend/` Next.js login UI and API integration.
- `backend/` Express API with MongoDB user authentication endpoint.

## Quick Start
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env values:
   ```bash
   cp .env.example .env
   ```
3. Start MongoDB locally.
4. Seed demo admin user:
   ```bash
   npm --workspace backend run seed
   ```
5. Run both services:
   ```bash
   npm run dev
   ```

## URLs
- Frontend: `http://localhost:3000`
- Backend API health: `http://localhost:5000/api/health`
- Login endpoint: `POST http://localhost:5000/api/auth/login`

## Demo Credentials
- Email: `admin@demo-school.com`
- Password: `Admin@123`
