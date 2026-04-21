// services/weatherService.js

const GEO_BASE_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_BASE_URL = "https://api.open-meteo.com/v1/forecast";

/**
 * Convert city name → latitude & longitude
 */
export async function getCoordinates(query) {
  const res = await fetch(
    `${GEO_BASE_URL}?name=${encodeURIComponent(query)}&count=1`,
  );

  if (!res.ok) {
    throw new Error("Failed to fetch location");
  }

  const data = await res.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("Location not found");
  }

  const location = data.results[0];

  return {
    name: location.name,
    country: location.country,
    latitude: location.latitude,
    longitude: location.longitude,
  };
}

/**
 * Fetch current weather using lat/lon
 */
export async function getCurrentWeather({ latitude, longitude }, units) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: [
      "temperature_2m",
      "apparent_temperature",
      "weathercode",
      "wind_speed_10m",
      "precipitation",
      "relativehumidity_2m",
    ].join(","),

    hourly: ["temperature_2m", "weathercode", "precipitation_probability"].join(
      ",",
    ),

    daily: ["temperature_2m_max", "temperature_2m_min", "weathercode"].join(
      ",",
    ),
    temperature_unit:
      units.temperature === "Fahrenheit (F)" ? "fahrenheit" : "celsius",
    wind_speed_unit: units.wind === "mph" ? "mph" : "kmh",
    precipitation_unit: units.precipitation === "inches (in)" ? "inch" : "mm",
  });

  const res = await fetch(`${WEATHER_BASE_URL}?${params}`);

  if (!res.ok) {
    throw new Error("Failed to fetch weather");
  }

  return res.json();
}

/**
 * Convenience function: city → weather
 */
export async function getWeatherByCity(city, units) {
  const location = await getCoordinates(city);
  const weather = await getCurrentWeather(location, units);

  return {
    location,
    weather,
  };
}
