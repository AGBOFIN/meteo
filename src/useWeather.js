import { useCallback, useEffect, useState } from "react";
import { fetchWeather } from "./api.js";

const REFRESH_MS = 60_000; // actualisation automatique toutes les minutes

export function useWeather(place) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatedAt, setUpdatedAt] = useState(null);

  const load = useCallback(
    async (signal) => {
      try {
        const json = await fetchWeather(place, signal);
        setData(json);
        setUpdatedAt(Date.now());
        setError("");
      } catch (e) {
        if (e.name !== "AbortError") setError(e.message);
      } finally {
        setLoading(false);
      }
    },
    [place]
  );

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    load(controller.signal);
    const id = setInterval(() => load(controller.signal), REFRESH_MS);
    return () => {
      controller.abort();
      clearInterval(id);
    };
  }, [load]);

  return { data, error, loading, updatedAt, refresh: () => load() };
}
