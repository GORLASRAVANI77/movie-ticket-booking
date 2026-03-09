import { useMemo } from "react";
import { Link } from "react-router-dom";
import { getBookings, getMovies } from "../utils/storage";

export default function Dashboard() {
  const bookings = getBookings();
  const movies = getMovies();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const totalSeats = useMemo(
    () => bookings.reduce((count, booking) => count + booking.seats.length, 0),
    [bookings]
  );

  return (
    <section className="panel-page">
      <div className="panel-header">
        <h1>User Dashboard</h1>
        <p>
          Welcome {currentUser?.name || "Guest"}. City: {localStorage.getItem("selectedCity") || currentUser?.city || "Hyderabad"}
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Movies</p>
          <h3>{movies.length}</h3>
        </div>
        <div className="stat-card">
          <p>Total Bookings</p>
          <h3>{bookings.length}</h3>
        </div>
        <div className="stat-card">
          <p>Seats Booked</p>
          <h3>{totalSeats}</h3>
        </div>
      </div>

      <div className="panel-actions">
        <Link to="/movies" className="primary-btn">Book New Ticket</Link>
        <Link to="/booking" className="secondary-btn">View Booking History</Link>
      </div>

      <div className="data-card">
        <h2>Recent Bookings</h2>
        {bookings.length === 0 ? (
          <p>No bookings yet. Start by booking your first show.</p>
        ) : (
          <div className="booking-list">
            {bookings.slice(0, 5).map((booking) => (
              <article key={booking.id} className="booking-card">
                <h3>{booking.movieTitle}</h3>
                <p>{booking.city || "-"} | {booking.theatre} | {booking.time}</p>
                <p>{booking.date} | Seats: {booking.seats.join(", ")}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
