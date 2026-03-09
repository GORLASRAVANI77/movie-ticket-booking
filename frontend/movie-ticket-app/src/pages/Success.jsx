import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { downloadTicket } from "../utils/ticket";

export default function Success() {
  const navigate = useNavigate();

  const lastBooking = useMemo(() => {
    return JSON.parse(localStorage.getItem("lastBooking") || "null");
  }, []);

  return (
    <section className="success success-card">
      <p className="hero-tag">Booking Confirmed</p>
      <h2>Your ticket is booked successfully</h2>
      {lastBooking ? (
        <div className="ticket-preview">
          <p><strong>{lastBooking.movieTitle}</strong></p>
          <p>{lastBooking.city} | {lastBooking.theatre}</p>
          <p>{lastBooking.date} | {lastBooking.time}</p>
          <p>Seats: {lastBooking.seats.join(", ")}</p>
          <p>Paid: Rs {lastBooking.totalAmount} via {lastBooking.paymentMethod}</p>
        </div>
      ) : null}

      <div className="hero-actions">
        <button
          onClick={() => downloadTicket(lastBooking)}
          className="primary-btn"
          disabled={!lastBooking}
        >
          Download Ticket
        </button>
        <button onClick={() => navigate("/booking")} className="success-btn">View My Bookings</button>
      </div>
    </section>
  );
}
