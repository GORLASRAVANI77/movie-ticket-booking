# Online Movie Ticket Booking App (Frontend)

This is your React frontend project with:
- User Dashboard
- Admin Dashboard
- Register + Login
- Location-based movies/theatres
- Dummy Razorpay payment flow
- Backend-first integration (with local fallback)

## Project Paths
- Frontend code: `C:\Users\srava\OneDrive\Desktop\fsd\reactjsforproject\movie-ticket-app`
- Backend code (your Spring Boot app): `C:\Users\srava\OneDrive\Desktop\fsd\advance java\OnlineMovieTicketBookingApp`

## How Backend Connection Works
The frontend uses `/api/*` in development and Vite proxies it to `http://localhost:8080`.
- Frontend API base: `src/api/api.js`
- Vite proxy config: `vite.config.js`

Connected backend endpoints:
- `GET /movies`, `POST /movies`
- `GET /theatres`
- `GET /users`, `POST /users`
- `POST /bookings`

## Run Backend (Spring Boot)
Open terminal in backend folder:
```powershell
cd "C:\Users\srava\OneDrive\Desktop\fsd\advance java\OnlineMovieTicketBookingApp"
.\mvnw.cmd spring-boot:run
```
Backend should run on `http://localhost:8080`.

## Run Frontend (React)
Open terminal in frontend folder:
```powershell
cd "C:\Users\srava\OneDrive\Desktop\fsd\reactjsforproject\movie-ticket-app"
npm install
npm run dev
```
Open `http://localhost:5173`.

## Notes
- If backend is running, app reads/writes backend data.
- If backend is unavailable, app falls back to localStorage so the app still works.
- Booking payload is adapted for your current backend entity shape.
