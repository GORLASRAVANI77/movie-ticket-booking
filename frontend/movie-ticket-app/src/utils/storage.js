import { CITY_THEATRES } from "../data/locations";

const MOVIES_KEY = "adminMovies";
const MOVIES_RESET_FLAG_KEY = "moviesResetForManualEntry_v1";
const BOOKINGS_KEY = "bookings";
const BOOKED_SEATS_KEY = "bookedSeatsByShow";
const USERS_KEY = "users";
const THEATRES_KEY = "cityTheatres";

const ensureManualMovieMode = () => {
  const alreadyReset = localStorage.getItem(MOVIES_RESET_FLAG_KEY) === "true";
  if (!alreadyReset) {
    localStorage.setItem(MOVIES_KEY, JSON.stringify([]));
    localStorage.setItem(MOVIES_RESET_FLAG_KEY, "true");
  }
};

export const getMovies = () => {
  ensureManualMovieMode();
  const savedMovies = JSON.parse(localStorage.getItem(MOVIES_KEY));
  return Array.isArray(savedMovies) ? savedMovies : [];
};

export const saveMovies = (movies) => {
  localStorage.setItem(MOVIES_KEY, JSON.stringify(movies));
};

export const resetMovies = () => {
  localStorage.setItem(MOVIES_KEY, JSON.stringify([]));
  return [];
};

export const getBookings = () => {
  const savedBookings = JSON.parse(localStorage.getItem(BOOKINGS_KEY));
  return Array.isArray(savedBookings) ? savedBookings : [];
};

export const saveBookings = (bookings) => {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
};

export const addBooking = (booking) => {
  const bookings = getBookings();
  const nextBookings = [booking, ...bookings];
  saveBookings(nextBookings);
  return nextBookings;
};

export const clearAllBookings = () => {
  localStorage.removeItem(BOOKINGS_KEY);
};

export const getUsers = () => {
  const savedUsers = JSON.parse(localStorage.getItem(USERS_KEY));
  return Array.isArray(savedUsers) ? savedUsers : [];
};

export const addUser = (user) => {
  const users = getUsers();
  const nextUsers = [...users, user];
  localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
  return nextUsers;
};

export const findUserByEmail = (email) => {
  const users = getUsers();
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
};

export const getCityTheatresMap = () => {
  const savedTheatres = JSON.parse(localStorage.getItem(THEATRES_KEY));
  if (savedTheatres && typeof savedTheatres === "object") {
    return savedTheatres;
  }

  localStorage.setItem(THEATRES_KEY, JSON.stringify(CITY_THEATRES));
  return CITY_THEATRES;
};

export const saveCityTheatresMap = (map) => {
  localStorage.setItem(THEATRES_KEY, JSON.stringify(map));
};

export const getTheatresByCity = (city) => {
  const map = getCityTheatresMap();
  return Array.isArray(map[city]) ? map[city] : [];
};

export const addTheatreForCity = (city, theatreName) => {
  const map = getCityTheatresMap();
  const existing = Array.isArray(map[city]) ? map[city] : [];
  map[city] = [...new Set([theatreName, ...existing])];
  saveCityTheatresMap(map);
  return map;
};

export const removeTheatreForCity = (city, theatreName) => {
  const map = getCityTheatresMap();
  const existing = Array.isArray(map[city]) ? map[city] : [];
  map[city] = existing.filter((value) => value !== theatreName);
  saveCityTheatresMap(map);
  return map;
};

const getBookedSeatsMap = () => {
  const data = JSON.parse(localStorage.getItem(BOOKED_SEATS_KEY));
  return data && typeof data === "object" ? data : {};
};

const saveBookedSeatsMap = (map) => {
  localStorage.setItem(BOOKED_SEATS_KEY, JSON.stringify(map));
};

export const getBookedSeatsForShow = (showKey) => {
  const map = getBookedSeatsMap();
  return Array.isArray(map[showKey]) ? map[showKey] : [];
};

export const addBookedSeatsForShow = (showKey, seats) => {
  const map = getBookedSeatsMap();
  const existing = Array.isArray(map[showKey]) ? map[showKey] : [];
  map[showKey] = [...new Set([...existing, ...seats])];
  saveBookedSeatsMap(map);
};
