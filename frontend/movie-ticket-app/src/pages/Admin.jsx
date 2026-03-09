import { useState } from "react";
import { saveMovieToBackend } from "../api/services";
import { COMMON_LANGUAGES } from "../data/locations";
import {
  addTheatreForCity,
  getBookings,
  getCityTheatresMap,
  getMovies,
  removeTheatreForCity,
  resetMovies,
  saveMovies
} from "../utils/storage";

const initialForm = {
  title: "",
  duration: "",
  format: "2D",
  price: 200,
  image: "",
  citiesCsv: "Hyderabad",
  selectedLanguages: ["English"]
};

const normalizeCityName = (value) => {
  return String(value || "")
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

export default function Admin() {
  const [movies, setMovies] = useState(getMovies());
  const [form, setForm] = useState(initialForm);
  const [editingMovieId, setEditingMovieId] = useState(null);
  const [theatreForm, setTheatreForm] = useState({ city: "", namesCsv: "" });
  const [theatresMap, setTheatresMap] = useState(getCityTheatresMap());
  const bookings = getBookings();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleLanguage = (language) => {
    setForm((prev) => {
      const exists = prev.selectedLanguages.includes(language);
      const selectedLanguages = exists
        ? prev.selectedLanguages.filter((item) => item !== language)
        : [...prev.selectedLanguages, language];

      return {
        ...prev,
        selectedLanguages: selectedLanguages.length ? selectedLanguages : ["English"]
      };
    });
  };

  const handleTheatreChange = (event) => {
    const { name, value } = event.target;
    setTheatreForm((prev) => ({ ...prev, [name]: value }));
  };

  const saveMovie = async (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.image.trim() || !form.duration.trim()) return;

    const cities = form.citiesCsv
      .split(",")
      .map((city) => normalizeCityName(city))
      .filter(Boolean);

    const moviePayload = {
      title: form.title,
      duration: form.duration,
      language: form.selectedLanguages[0] || "English",
      languages: form.selectedLanguages,
      format: form.format,
      price: Number(form.price),
      image: form.image,
      cities: cities.length ? cities : ["All"]
    };

    if (editingMovieId) {
      const nextMovies = movies.map((movie) =>
        movie.id === editingMovieId ? { ...movie, ...moviePayload } : movie
      );
      setMovies(nextMovies);
      saveMovies(nextMovies);
      setEditingMovieId(null);
      setForm(initialForm);
      return;
    }

    const newMovie = { ...moviePayload, id: Date.now() };

    try {
      await saveMovieToBackend(newMovie);
    } catch (error) {
      // keep local catalog if backend add fails
    }

    const nextMovies = [newMovie, ...movies];
    setMovies(nextMovies);
    saveMovies(nextMovies);
    setForm(initialForm);
  };

  const editMovie = (movie) => {
    setEditingMovieId(movie.id);
    setForm({
      title: movie.title || "",
      duration: movie.duration || "",
      format: movie.format || "2D",
      price: movie.price || 200,
      image: movie.image || "",
      citiesCsv: (movie.cities || []).join(", "),
      selectedLanguages: movie.languages || [movie.language || "English"]
    });
  };

  const cancelEdit = () => {
    setEditingMovieId(null);
    setForm(initialForm);
  };

  const addTheatreBatch = (event) => {
    event.preventDefault();
    if (!theatreForm.city.trim() || !theatreForm.namesCsv.trim()) return;

    const normalizedCity = normalizeCityName(theatreForm.city);

    const names = theatreForm.namesCsv
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean);

    let nextMap = theatresMap;
    names.forEach((name) => {
      nextMap = addTheatreForCity(normalizedCity, name);
    });

    setTheatresMap(nextMap);
    setTheatreForm((prev) => ({ ...prev, city: normalizedCity, namesCsv: "" }));
  };

  const removeTheatre = (city, theatreName) => {
    const next = removeTheatreForCity(city, theatreName);
    setTheatresMap(next);
  };

  const removeMovie = (id) => {
    const nextMovies = movies.filter((movie) => movie.id !== id);
    setMovies(nextMovies);
    saveMovies(nextMovies);
    if (editingMovieId === id) cancelEdit();
  };

  const clearAllMovies = () => {
    const empty = resetMovies();
    setMovies(empty);
    cancelEdit();
  };

  return (
    <section className="panel-page">
      <div className="panel-header">
        <h1>Admin Dashboard</h1>
        <p>Add movies manually, edit anytime, and manage theatres by city.</p>
      </div>

      <div className="admin-layout">
        <form className="data-card" onSubmit={saveMovie}>
          <h2>{editingMovieId ? "Edit Movie" : "Add New Movie"}</h2>
          <input name="title" placeholder="Movie title" value={form.title} onChange={handleChange} />
          <input name="duration" placeholder="Duration (e.g. 2h 20m)" value={form.duration} onChange={handleChange} />
          <input name="image" placeholder="Poster image URL" value={form.image} onChange={handleChange} />
          <input name="citiesCsv" placeholder="Cities comma-separated" value={form.citiesCsv} onChange={handleChange} />

          <div className="form-row">
            <select name="format" value={form.format} onChange={handleChange}>
              <option>2D</option>
              <option>3D</option>
              <option>IMAX</option>
              <option>4DX</option>
            </select>
            <input name="price" type="number" min="1" value={form.price} onChange={handleChange} />
          </div>

          <div className="language-grid">
            {COMMON_LANGUAGES.map((language) => (
              <label key={language} className="lang-pill">
                <input
                  type="checkbox"
                  checked={form.selectedLanguages.includes(language)}
                  onChange={() => toggleLanguage(language)}
                />
                <span>{language}</span>
              </label>
            ))}
          </div>

          <div className="panel-actions">
            <button type="submit" className="primary-btn login-action">
              {editingMovieId ? "Update Movie" : "Save Movie"}
            </button>
            {editingMovieId ? (
              <button type="button" className="secondary-btn" onClick={cancelEdit}>Cancel Edit</button>
            ) : null}
            <button type="button" className="secondary-btn" onClick={clearAllMovies}>Clear All Movies</button>
          </div>
        </form>

        <form className="data-card" onSubmit={addTheatreBatch}>
          <h2>Add Theatre By City</h2>
          <div className="form-row">
            <input
              name="city"
              placeholder="Type city/location"
              value={theatreForm.city}
              onChange={handleTheatreChange}
            />
            <input
              name="namesCsv"
              placeholder="Theatre names comma-separated"
              value={theatreForm.namesCsv}
              onChange={handleTheatreChange}
            />
            <button type="submit" className="primary-btn login-action">Add Theatre</button>
          </div>

          <div className="admin-movie-list">
            {(theatresMap[theatreForm.city] || []).map((theatre) => (
              <article key={`${theatreForm.city}-${theatre}`} className="admin-movie-item">
                <div>
                  <h3>{theatre}</h3>
                  <p>{theatreForm.city}</p>
                </div>
                <button type="button" className="danger-btn" onClick={() => removeTheatre(theatreForm.city, theatre)}>
                  Delete
                </button>
              </article>
            ))}
          </div>
        </form>
      </div>

      <div className="data-card">
        <h2>Movie Catalog ({movies.length})</h2>
        {movies.length === 0 ? <p>No movies yet. Add manually using the form above.</p> : null}
        <div className="admin-movie-list">
          {movies.map((movie) => (
            <article key={movie.id} className="admin-movie-item">
              <div>
                <h3>{movie.title}</h3>
                <p>{(movie.languages || [movie.language || "English"]).join(", ")} | {movie.duration} | {movie.format}</p>
                <p>Cities: {(movie.cities || ["All"]).join(", ")}</p>
              </div>
              <div className="row-actions">
                <button className="secondary-btn" onClick={() => editMovie(movie)}>Edit</button>
                <button className="danger-btn" onClick={() => removeMovie(movie.id)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="data-card">
        <h2>Recent Bookings ({bookings.length})</h2>
        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <div className="booking-list">
            {bookings.slice(0, 8).map((booking) => (
              <article key={booking.id} className="booking-card">
                <h3>{booking.movieTitle}</h3>
                <p>{booking.customer} | {booking.city || "-"} | {booking.theatre} - {booking.time}</p>
                <p>{booking.date} | Seats: {booking.seats.join(", ")} | Amount: Rs {booking.totalAmount}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
