# Météo en direct (React + Vite)

Application React qui affiche la météo en temps réel avec l'API gratuite Open-Meteo (aucune clé API requise).

## Lancer le projet
```bash
npm install
npm run dev
```
Ouvrir http://localhost:5173

## Fonctionnalités
- Recherche de ville (géocodage Open-Meteo) et bouton « Ma position »
- Météo actuelle : température, ressenti, humidité, vent, pluie
- Actualisation automatique toutes les minutes + heure locale de la ville en direct
- Prévisions sur 5 jours
- Arrière-plan qui change selon la météo (jour, nuit, pluie, orage…)

## Structure
- `src/api.js` : appels à l'API
- `src/useWeather.js` : hook personnalisé (fetch + rafraîchissement)
- `src/weather.js` : codes météo -> libellés, icônes, thèmes
- `src/SearchBar.jsx`, `CurrentWeather.jsx`, `Forecast.jsx` : composants
