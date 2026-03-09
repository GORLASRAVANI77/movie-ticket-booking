import API from "./api";
import { getMovies, getTheatresByCity } from "../utils/storage";

const toMinutes = (value) => {
  if (typeof value === "number") return value;
  if (!value) return 120;

  const text = String(value).toLowerCase();
  const hourMatch = text.match(/(\d+)\s*h/);
  const minuteMatch = text.match(/(\d+)\s*m/);

  const hours = hourMatch ? Number(hourMatch[1]) : 0;
  const minutes = minuteMatch ? Number(minuteMatch[1]) : 0;

  if (hours === 0 && minutes === 0) return 120;
  return hours * 60 + minutes;
};

const normalize = (value) => String(value || "").trim().toLowerCase();

const dedupeMovies = (movies) => {
  const seen = new Set();
  return movies.filter((movie) => {
    const key = `${normalize(movie.title)}|${normalize(movie.language)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const cityIncluded = (movieCities, city) => {
  if (!normalize(city)) return true;
  if (!Array.isArray(movieCities) || movieCities.length === 0) return true;
  const wanted = normalize(city);
  return movieCities.some((entry) => normalize(entry) === "all" || normalize(entry) === wanted);
};

const getLocalMoviesByCity = (city) => {
  const filtered = getMovies().filter((movie) => cityIncluded(movie.cities, city));
  return dedupeMovies(filtered);
};

export const fetchMoviesByCity = async (city) => {
  return { data: getLocalMoviesByCity(city), source: "local" };
};

const getTheatresFromLocalMap = (city) => {
  const direct = getTheatresByCity(city);
  if (direct.length > 0) return direct;

  const allMovies = getMovies();
  const matchedCities = new Set();
  allMovies.forEach((movie) => {
    (movie.cities || []).forEach((entry) => {
      if (normalize(entry) === normalize(city)) matchedCities.add(entry);
    });
  });

  for (const matched of matchedCities) {
    const theatres = getTheatresByCity(matched);
    if (theatres.length > 0) return theatres;
  }

  return [];
};

export const fetchTheatresByCity = async (city) => {
  try {
    const response = await API.get("/theatres");
    const theatres = Array.isArray(response.data) ? response.data : [];

    const cityTheatres = theatres
      .filter((theatre) => normalize(theatre.location).includes(normalize(city)))
      .map((theatre) => theatre.name)
      .filter(Boolean);

    if (cityTheatres.length > 0) {
      return { data: [...new Set(cityTheatres)], source: "backend" };
    }
  } catch (error) {
    // fallback below
  }

  return { data: getTheatresFromLocalMap(city), source: "local" };
};

export const fetchUsers = async () => {
  const response = await API.get("/users");
  return Array.isArray(response.data) ? response.data : [];
};

export const registerUser = async (payload) => {
  return API.post("/users", {
    name: payload.name,
    email: payload.email,
    password: payload.password,
    role: payload.role || "USER"
  });
};

export const authenticateUser = async (email, password) => {
  const users = await fetchUsers();
  return users.find((user) => user.email === email && user.password === password) || null;
};

export const saveMovieToBackend = async (movie) => {
  return API.post("/movies", {
    name: movie.title,
    duration: toMinutes(movie.duration)
  });
};

export const createBookingOnBackend = async (payload) => {
  if (!payload?.userId) return null;

  return API.post("/bookings", {
    user: { id: payload.userId },
    seats: [],
    bookingTime: new Date().toISOString(),
    payment: {
      amount: payload.totalAmount,
      status: "PAID"
    },
    totalAmount: payload.totalAmount
  });
};

