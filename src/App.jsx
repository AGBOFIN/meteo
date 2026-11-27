import { useState } from "react";
import SearchBar from "./SearchBar.jsx";
import CurrentWeather from "./CurrentWeather.jsx";
import Forecast from "./Forecast.jsx";
import { useWeather } from "./useWeather.js";
import { themeFor } from "./weather.js";

// Ville affichée au démarrage (modifiable)
const DEFAULT_PLACE = { name: "Lomé", country: "Togo", latitude: 6.1375, longitude: 1.2123 };

export default function App() {
  const [place, setPlace] = useState(DEFAULT_PLACE);
  const { data, error, loading, updatedAt, refresh } = useWeather(place);

  const theme = data ? themeFor(data.current.weather_code, data.current.is_day) : "cloud";

  return (
    <main className="app" data-theme={theme}>
      <div className="panel">
        <SearchBar onSelect={setPlace} />

        {loading && !data && <p className="status">Chargement de la météo…</p>}
        {error && (
          <p className="status error" role="alert">
            {error}{" "}
            <button type="button" className="link" onClick={refresh}>
              Réessayer
            </button>
          </p>
        )}

        {data && (
          <>
            <CurrentWeather place={place} data={data} updatedAt={updatedAt} onRefresh={refresh} />
            <Forecast daily={data.daily} />
          </>
        )}
      </div>
    </main>
  );
}
