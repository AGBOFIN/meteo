import { useEffect, useState } from "react";
import { describe } from "./weather.js";

function useNow(intervalMs) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

export default function CurrentWeather({ place, data, updatedAt, onRefresh }) {
  const now = useNow(1000);
  const { current, timezone } = data;
  const { label, icon } = describe(current.weather_code);

  const localTime = new Date(now).toLocaleTimeString("fr-FR", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const seconds = Math.max(0, Math.round((now - updatedAt) / 1000));

  return (
    <section className="current" aria-live="polite">
      <p className="place">
        {place.name}
        {place.country ? `, ${place.country}` : ""}
      </p>
      <p className="clock">Heure locale : {localTime}</p>

      <div className="temp-row">
        <span className="temp">{Math.round(current.temperature_2m)}°</span>
        <div className="condition">
          <span className="icon" aria-hidden="true">
            {icon}
          </span>
          <span>{label}</span>
        </div>
      </div>

      <dl className="stats">
        <div>
          <dt>Ressenti</dt>
          <dd>{Math.round(current.apparent_temperature)}°C</dd>
        </div>
        <div>
          <dt>Humidité</dt>
          <dd>{current.relative_humidity_2m} %</dd>
        </div>
        <div>
          <dt>Vent</dt>
          <dd>{Math.round(current.wind_speed_10m)} km/h</dd>
        </div>
        <div>
          <dt>Pluie</dt>
          <dd>{current.precipitation} mm</dd>
        </div>
      </dl>

      <p className="updated">
        Mis à jour il y a {seconds} s ·{" "}
        <button type="button" className="link" onClick={onRefresh}>
          Actualiser
        </button>
      </p>
    </section>
  );
}
