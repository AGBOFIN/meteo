import { useEffect, useState } from "react";
import { searchCities } from "./api.js";

export default function SearchBar({ onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");

  // Recherche avec délai (debounce) pour limiter les appels API
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setMessage("");
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const cities = await searchCities(query.trim(), controller.signal);
        setResults(cities);
        setMessage(cities.length ? "" : "Aucune ville trouvée. Vérifiez l'orthographe.");
      } catch (e) {
        if (e.name !== "AbortError") setMessage(e.message);
      }
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  function choose(city) {
    onSelect(city);
    setQuery("");
    setResults([]);
  }

  function locate() {
    if (!navigator.geolocation) {
      setMessage("La géolocalisation n'est pas disponible sur cet appareil.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        choose({ name: "Ma position", latitude: coords.latitude, longitude: coords.longitude }),
      () => setMessage("Position refusée. Cherchez plutôt une ville.")
    );
  }

  return (
    <div className="search">
      <div className="search-row">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Chercher une ville"
          aria-label="Chercher une ville"
        />
        <button type="button" onClick={locate}>
          Ma position
        </button>
      </div>
      {message && <p className="hint">{message}</p>}
      {results.length > 0 && (
        <ul className="suggestions">
          {results.map((c) => (
            <li key={`${c.latitude}-${c.longitude}`}>
              <button type="button" onClick={() => choose(c)}>
                {c.name}
                <span>{[c.admin, c.country].filter(Boolean).join(", ")}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
