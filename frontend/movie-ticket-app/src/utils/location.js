import { CITY_COORDINATES, SUPPORTED_CITIES } from "../data/locations";

const toRadians = (value) => (value * Math.PI) / 180;

const getDistanceKm = (lat1, lng1, lat2, lng2) => {
  const EARTH_RADIUS = 6371;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS * c;
};

const CITY_ALIASES = {
  Hyderabad: ["hyderabad", "secunderabad"],
  Bengaluru: ["bengaluru", "bangalore"],
  Chennai: ["chennai", "madras"],
  Mumbai: ["mumbai", "bombay", "navi mumbai"],
  Delhi: ["new delhi", "delhi", "gurgaon", "noida"],
  Kolkata: ["kolkata", "calcutta"],
  Pune: ["pune", "poona"],
  Ahmedabad: ["ahmedabad", "amdavad"],
  Kochi: ["kochi", "cochin"],
  Piler: ["piler", "pileru", "piler town"]
};

const toTitleCase = (value) => {
  return String(value || "")
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

const mapToCity = (rawCityName) => {
  if (!rawCityName) return null;
  const normalized = String(rawCityName).toLowerCase().trim();

  for (const city of SUPPORTED_CITIES) {
    const aliases = CITY_ALIASES[city] || [city.toLowerCase()];
    if (aliases.some((alias) => normalized.includes(alias) || alias.includes(normalized))) {
      return city;
    }
  }

  return toTitleCase(rawCityName);
};

export const resolveNearestCity = (latitude, longitude) => {
  let nearestCity = SUPPORTED_CITIES[0];
  let bestDistance = Number.POSITIVE_INFINITY;

  SUPPORTED_CITIES.forEach((city) => {
    const point = CITY_COORDINATES[city];
    const distance = getDistanceKm(latitude, longitude, point.lat, point.lng);

    if (distance < bestDistance) {
      bestDistance = distance;
      nearestCity = city;
    }
  });

  return nearestCity;
};

const reverseLookupCity = async (latitude, longitude) => {
  const endpoint = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1&accept-language=en`;

  try {
    const response = await fetch(endpoint, {
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) return null;

    const payload = await response.json();
    const address = payload?.address || {};

    const rawCity =
      address.city ||
      address.town ||
      address.village ||
      address.municipality ||
      address.hamlet ||
      address.state_district ||
      address.county ||
      address.state;

    return mapToCity(rawCity);
  } catch (error) {
    return null;
  }
};

export const detectCurrentCity = () => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const cityFromLookup = await reverseLookupCity(latitude, longitude);
        resolve(cityFromLookup || resolveNearestCity(latitude, longitude));
      },
      () => resolve(null),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  });
};

