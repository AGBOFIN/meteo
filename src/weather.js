// Codes météo WMO -> libellé, icône et thème visuel
const CODES = {
  0: ["Ciel dégagé", "☀️", "clear"],
  1: ["Plutôt dégagé", "🌤️", "clear"],
  2: ["Partiellement nuageux", "⛅", "cloud"],
  3: ["Couvert", "☁️", "cloud"],
  45: ["Brouillard", "🌫️", "fog"],
  48: ["Brouillard givrant", "🌫️", "fog"],
  51: ["Bruine légère", "🌦️", "rain"],
  53: ["Bruine", "🌦️", "rain"],
  55: ["Bruine dense", "🌧️", "rain"],
  61: ["Pluie faible", "🌦️", "rain"],
  63: ["Pluie", "🌧️", "rain"],
  65: ["Forte pluie", "🌧️", "rain"],
  71: ["Neige faible", "🌨️", "snow"],
  73: ["Neige", "🌨️", "snow"],
  75: ["Forte neige", "❄️", "snow"],
  80: ["Averses légères", "🌦️", "rain"],
  81: ["Averses", "🌧️", "rain"],
  82: ["Averses violentes", "⛈️", "storm"],
  95: ["Orage", "⛈️", "storm"],
  96: ["Orage et grêle", "⛈️", "storm"],
  99: ["Orage violent et grêle", "⛈️", "storm"],
};

export function describe(code) {
  const [label, icon, theme] = CODES[code] ?? ["Conditions inconnues", "🌡️", "cloud"];
  return { label, icon, theme };
}

export function themeFor(code, isDay) {
  const { theme } = describe(code);
  return theme === "clear" && !isDay ? "night" : theme;
}
