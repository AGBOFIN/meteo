// API Open-Meteo : gratuite, sans clé API.
const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const METEO_URL = "https://api.open-meteo.com/v1/forecast";

export async function searchCities(query, signal) {
  const url = `${GEO_URL}?name=${encodeURIComponent(query)}&count=5&language=fr`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error("Recherche impossible pour le moment.");
  const data = await res.json();
  return (data.results ?? []).map((c) => ({
    name: c.name,
    country: c.country,
    admin: c.admin1,
    latitude: c.latitude,
    longitude: c.longitude,
  }));
}

export async function fetchWeather({ latitude, longitude }, signal) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current:
      "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    timezone: "auto",
    forecast_days: "6",
  });
  const res = await fetch(`${METEO_URL}?${params}`, { signal });
  if (!res.ok) throw new Error("Impossible de récupérer la météo.");
  return res.json();
}
