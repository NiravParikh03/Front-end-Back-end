# Secure Auth Frontend (React + Vite)

## What this includes
- React app (Vite)
- Login form
- AuthProvider using httpOnly refresh cookie flow
- ProtectedRoute
- Simple Dashboard that calls protected `/api/profile`

## Quick install

1. Ensure Node.js 18+ installed.
2. In this folder run:
   ```bash
   npm install
   ```
3. Create `.env` in project root or set env var for API endpoint:
   ```bash
   VITE_API_BASE=http://localhost:4000/api
   ```
4. Run dev server:
   ```bash
   npm run dev
   ```

## Notes
- This frontend expects the backend to set an httpOnly cookie on `/api/auth/login` and accept requests to `/api/auth/refresh`.
- For production, serve over HTTPS and ensure `withCredentials` and cookie `secure` flags are set appropriately.
