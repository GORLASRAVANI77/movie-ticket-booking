import { useMemo, useState } from "react";
import { clearAllBookings, getBookings } from "../utils/storage";
import { downloadTicket } from "../utils/ticket";

export default function BookingHistory() {
  const [bookings, setBookings] = useState(getBookings());

  const totalSpend = useMemo(
    () => bookings.reduce((sum, booking) => sum + booking.totalAmount, 0),
    [bookings]
  );

  const clearBookings = () => {
    clearAllBookings();
    setBookings([]);
  };

  return (
    <section className="panel-page">
      <div className="panel-header">
        <h1>My Bookings</h1>
        <p>Total spent: Rs {totalSpend}</p>
      </div>

      <button onClick={clearBookings} className="danger-btn">Clear Booking History</button>

      <div className="booking-list">
        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          bookings.map((booking) => (
            <article className="booking-card" key={booking.id}>
              <h3>{booking.movieTitle}</h3>
              <p>{booking.theatre} | {booking.date} - {booking.time}</p>
              <p>Seats: {booking.seats.join(", ")}</p>
              <p>Amount: Rs {booking.totalAmount}</p>
              <button className="secondary-btn" onClick={() => downloadTicket(booking)}>Download Ticket</button>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
