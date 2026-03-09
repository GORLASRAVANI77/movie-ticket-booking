import { Link } from "react-router-dom";

export default function Home() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  const role = (localStorage.getItem("userRole") || "").toLowerCase();
  const isAdmin = role === "admin" || String(currentUser?.role || "").toUpperCase() === "ADMIN";

  return (
    <section className="home home-bms">
      <div className="hero-card hero-wide cinematic-card">
        <p className="hero-tag">CineBook Premiere</p>
        <h1>Experience Movies Like A Festival Night</h1>
        <p className="hero-subtitle">
          Pick your city, choose language and format, reserve your seats, and step into the show with instant e-ticket access.
        </p>

        <div className="hero-actions">
          <Link to="/movies" className="primary-btn">Book Your Show</Link>
          <Link to="/dashboard" className="secondary-btn">My Dashboard</Link>
          {isAdmin ? <Link to="/admin" className="secondary-btn">Admin Panel</Link> : null}
        </div>
      </div>

      <div className="home-strips cinematic-grid">
        <article className="data-card">
          <h3>Live City Detection</h3>
          <p>Auto-detect your location and load matching theatres instantly.</p>
        </article>
        <article className="data-card">
          <h3>Multi Language Booking</h3>
          <p>Select one or more languages to find your preferred show quickly.</p>
        </article>
        <article className="data-card">
          <h3>Ticket Ready In Seconds</h3>
          <p>Complete payment and download your ticket instantly.</p>
        </article>
      </div>
    </section>
  );
}
