import { describe } from "./weather.js";

export default function Forecast({ daily }) {
  return (
    <section className="forecast" aria-label="Prévisions des prochains jours">
      <ul>
        {daily.time.slice(1).map((date, i) => {
          const k = i + 1;
          const { icon, label } = describe(daily.weather_code[k]);
          const day = new Date(date + "T12:00:00").toLocaleDateString("fr-FR", {
            weekday: "short",
            day: "numeric",
          });
          return (
            <li key={date}>
              <span className="day">{day}</span>
              <span className="icon" role="img" aria-label={label}>
                {icon}
              </span>
              <span className="range">
                {Math.round(daily.temperature_2m_max[k])}°
                <small> / {Math.round(daily.temperature_2m_min[k])}°</small>
              </span>
              <span className="rain">{daily.precipitation_probability_max[k] ?? 0} %</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
