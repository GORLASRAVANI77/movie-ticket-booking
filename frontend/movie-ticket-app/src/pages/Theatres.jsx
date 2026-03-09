import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { fetchTheatresByCity } from "../api/services";

const showTimes = ["10:00 AM", "1:00 PM", "6:00 PM", "9:30 PM"];

const today = () => {
  const now = new Date();
  return now.toISOString().slice(0, 10);
};

export default function Theatres() {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedMovie = location.state?.movie || JSON.parse(localStorage.getItem("selectedMovie"));
  const city = location.state?.city || localStorage.getItem("selectedCity") || "Hyderabad";

  const [theatres, setTheatres] = useState([]);
  const [source, setSource] = useState("local");
  const [showDate, setShowDate] = useState(today());

  useEffect(() => {
    let active = true;

    const loadTheatres = async () => {
      const result = await fetchTheatresByCity(city);
      if (active) {
        setTheatres(result.data);
        setSource(result.source);
      }
    };

    if (selectedMovie) loadTheatres();

    return () => {
      active = false;
    };
  }, [city, selectedMovie]);

  const handleNavigate = (theatre, time) => {
    const showKey = `${selectedMovie?.id || "movie"}-${city}-${theatre}-${time}-${showDate}`;
    navigate("/seats", {
      state: {
        movie: selectedMovie,
        theatre,
        time,
        city,
        date: showDate,
        showKey
      }
    });
  };

  if (!selectedMovie) {
    return (
      <section className="panel-page">
        <div className="data-card">
          <h2>No movie selected</h2>
          <p>Please choose a movie first from the Movies page.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="panel-page">
      <div className="panel-header">
        <h1>Choose Theatre & Show Time</h1>
        <p>{selectedMovie.title} | {city} | Source: {source}</p>
      </div>

      <div className="data-card">
        <h3>Select Show Date</h3>
        <input
          type="date"
          value={showDate}
          min={today()}
          onChange={(event) => setShowDate(event.target.value)}
        />
      </div>

      <div className="theatres-grid">
        {theatres.map((theatre) => (
          <article key={theatre} className="theatre-card">
            <h3>{theatre}</h3>
            <div className="time-chips">
              {showTimes.map((time) => (
                <button key={time} onClick={() => handleNavigate(theatre, time)}>{time}</button>
              ))}
            </div>
          </article>
        ))}
        {theatres.length === 0 ? <p>No theatres available in {city} for this movie.</p> : null}
      </div>
    </section>
  );
}
