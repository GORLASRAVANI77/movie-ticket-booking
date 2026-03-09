import { useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { getBookedSeatsForShow } from "../utils/storage";

const seats = [
  "A1","A2","A3","A4","A5","A6","A7","A8","A9","A10",
  "B1","B2","B3","B4","B5","B6","B7","B8","B9","B10",
  "C1","C2","C3","C4","C5","C6","C7","C8","C9","C10",
  "D1","D2","D3","D4","D5","D6","D7","D8","D9","D10",
  "E1","E2","E3","E4","E5","E6","E7","E8","E9","E10"
];

export default function Seats() {
  const location = useLocation();
  const navigate = useNavigate();

  const movie = location.state?.movie || JSON.parse(localStorage.getItem("selectedMovie"));
  const theatre = location.state?.theatre;
  const time = location.state?.time;
  const city = location.state?.city;
  const date = location.state?.date;
  const showKey = location.state?.showKey;

  const [selected, setSelected] = useState([]);
  const booked = useMemo(() => (showKey ? getBookedSeatsForShow(showKey) : []), [showKey]);

  const toggleSeat = (seat) => {
    if (booked.includes(seat)) return;

    if (selected.includes(seat)) {
      setSelected((prev) => prev.filter((value) => value !== seat));
    } else {
      setSelected((prev) => [...prev, seat]);
    }
  };

  const proceed = () => {
    if (!movie || !theatre || !time || !showKey || selected.length === 0) return;

    const pendingBooking = {
      movie,
      theatre,
      time,
      date,
      city,
      showKey,
      seats: selected
    };

    localStorage.setItem("pendingBooking", JSON.stringify(pendingBooking));
    navigate("/payment", { state: pendingBooking });
  };

  if (!movie || !theatre || !time || !showKey) {
    return (
      <section className="panel-page">
        <div className="data-card">
          <h2>Seat selection unavailable</h2>
          <p>Please choose a movie, theatre, and show time first.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="seat-container">
      <h2>Select Seats</h2>
      <p>{movie.title} | {theatre} | {date || "-"} | {time}</p>
      <div className="screen">SCREEN</div>

      <div className="seat-grid">
        {seats.map((seat) => (
          <div
            key={seat}
            onClick={() => toggleSeat(seat)}
            className={`seat ${selected.includes(seat) ? "selected" : ""} ${booked.includes(seat) ? "booked" : ""}`}
          >
            {seat}
          </div>
        ))}
      </div>

      <div className="seat-action">
        <button onClick={proceed} className="primary-btn" disabled={selected.length === 0}>
          Proceed To Payment ({selected.length})
        </button>
      </div>
    </section>
  );
}
