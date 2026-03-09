import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchMoviesByCity, fetchTheatresByCity } from "../api/services";
import { COMMON_LANGUAGES, SUPPORTED_CITIES } from "../data/locations";
import { detectCurrentCity } from "../utils/location";

const normalizeCity = (value) => {
  return String(value || "")
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

const matchCity = (left, right) => String(left || "").trim().toLowerCase() === String(right || "").trim().toLowerCase();

export default function Movies() {
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [customCity, setCustomCity] = useState("");
  const [movies, setMovies] = useState([]);
  const [cityTheatres, setCityTheatres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState("local");
  const [languageFilters, setLanguageFilters] = useState([]);
  const [formatFilter, setFormatFilter] = useState("All");

  useEffect(() => {
    let active = true;
    const hasSelectedLocation = Boolean(city.trim());

    const loadData = async () => {
      setLoading(true);
      const moviePromise = fetchMoviesByCity(city);
      const theatrePromise = hasSelectedLocation
        ? fetchTheatresByCity(city)
        : Promise.resolve({ data: [], source: "none" });

      const [movieResult, theatreResult] = await Promise.all([moviePromise, theatrePromise]);

      if (!active) return;

      setMovies(movieResult.data);
      setCityTheatres(theatreResult.data);
      setSource(hasSelectedLocation ? `${movieResult.source}/${theatreResult.source}` : movieResult.source);
      setLoading(false);
    };

    loadData();
    if (hasSelectedLocation) {
      localStorage.setItem("selectedCity", city);
    }

    return () => {
      active = false;
    };
  }, [city]);

  const detectLocation = async () => {
    const detectedCity = await detectCurrentCity();
    if (detectedCity) {
      setCity(normalizeCity(detectedCity));
      setCustomCity("");
    }
  };

  const applyCustomCity = () => {
    const next = normalizeCity(customCity);
    if (next) setCity(next);
  };

  const languageOptions = useMemo(() => {
    const movieLanguages = movies.flatMap((movie) => movie.languages || [movie.language || "English"]);
    return [...new Set([...COMMON_LANGUAGES, ...movieLanguages])];
  }, [movies]);

  const toggleLanguage = (language) => {
    setLanguageFilters((prev) => {
      const exists = prev.includes(language);
      return exists ? prev.filter((item) => item !== language) : [...prev, language];
    });
  };

  const formats = useMemo(() => {
    return ["All", ...new Set(movies.map((movie) => movie.format || "2D"))];
  }, [movies]);

  const hasSelectedLocation = Boolean(city.trim());
  const hasTheatres = cityTheatres.length > 0;

  const availableMovies = useMemo(() => {
    return movies.filter((movie) => {
      const inCity = !hasSelectedLocation
        || !Array.isArray(movie.cities)
        || movie.cities.some((entry) => matchCity(entry, "All") || matchCity(entry, city));
      const movieLanguages = movie.languages || [movie.language || "English"];
      const inLanguage = languageFilters.length === 0 || movieLanguages.some((lang) => languageFilters.includes(lang));
      const inFormat = formatFilter === "All" || (movie.format || "2D") === formatFilter;
      return inCity && inLanguage && inFormat;
    });
  }, [movies, city, languageFilters, formatFilter, hasSelectedLocation]);

  const bookMovie = (movie) => {
    if (!hasSelectedLocation || !hasTheatres) return;
    localStorage.setItem("selectedMovie", JSON.stringify(movie));
    navigate("/theatres", { state: { movie, city } });
  };

  return (
    <section className="movies-page">
      <div className="movies-hero">
        <h1 className="page-title">{hasSelectedLocation ? `Movies In ${city}` : "All Movies"}</h1>
        <p>Find the best shows near you and book instantly.</p>
      </div>

      <div className="location-toolbar">
        <label htmlFor="city">Location</label>
        <select
          id="city"
          value={!hasSelectedLocation ? "" : SUPPORTED_CITIES.some((item) => matchCity(item, city)) ? normalizeCity(city) : "Custom"}
          onChange={(event) => {
            const nextCity = event.target.value;
            if (nextCity === "") {
              setCity("");
              return;
            }
            if (nextCity !== "Custom") setCity(normalizeCity(nextCity));
          }}
        >
          <option value="">Select Location</option>
          {SUPPORTED_CITIES.map((item) => (
            <option key={item}>{item}</option>
          ))}
          <option>Custom</option>
        </select>

        <input
          value={customCity}
          onChange={(event) => setCustomCity(event.target.value)}
          placeholder="Enter city manually"
          className="city-input"
        />
        <button className="secondary-btn" onClick={applyCustomCity}>Apply City</button>
        <button className="secondary-btn" onClick={detectLocation}>Use Live Location</button>
      </div>

      <div className="filter-toolbar">
        <div className="language-grid compact">
          {languageOptions.map((language) => (
            <label key={language} className="lang-pill">
              <input
                type="checkbox"
                checked={languageFilters.includes(language)}
                onChange={() => toggleLanguage(language)}
              />
              <span>{language}</span>
            </label>
          ))}
        </div>

        <select value={formatFilter} onChange={(event) => setFormatFilter(event.target.value)}>
          {formats.map((format) => (
            <option key={format}>{format}</option>
          ))}
        </select>

        <span className="source-tag">Data source: {source}</span>
      </div>

      {hasSelectedLocation && !hasTheatres && !loading ? (
        <div className="data-card">
          <p>No theatres available in {city}. Add theatres in Admin first, then booking will be enabled.</p>
        </div>
      ) : null}

      {loading ? (
        <div className="data-card"><p>{hasSelectedLocation ? `Loading movies for ${city}...` : "Loading all movies..."}</p></div>
      ) : (
        <div className="movies-container fixed-grid">
          {availableMovies.map((movie) => (
            <article className="movie-card" key={`${movie.id}-${movie.title}-${movie.language}`}>
              <img src={movie.image} alt={movie.title} className="movie-poster" />
              <h3>{movie.title}</h3>
              <p>{(movie.languages || [movie.language || "English"]).join(", ")}</p>
              <p>{movie.duration} | {movie.format || "2D"}</p>
              <p>From Rs {movie.price}</p>
              <button
                onClick={() => bookMovie(movie)}
                className={`book-btn ${!hasSelectedLocation || !hasTheatres ? "disabled-btn" : ""}`}
                disabled={!hasSelectedLocation || !hasTheatres}
              >
                {!hasSelectedLocation ? "Select Location First" : hasTheatres ? "Book Tickets" : "No Theatres Available"}
              </button>
            </article>
          ))}
          {availableMovies.length === 0 ? <p>No movies available for this filter/location.</p> : null}
        </div>
      )}
    </section>
  );
}
