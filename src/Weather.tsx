
import React, { useState, useEffect } from "react";
import axios from "axios";
import WeatherForecast from "./WeatherForecast";

const apiKey = "b7e8abaf42bf72f0e1ea902od4ebtd03";

export default function Weather() {
  const [city, setCity] = useState("London");
  const [weather, setWeather] = useState<any>(null);
  const [unit, setUnit] = useState("celsius");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function search(cityName: string) {
    let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${encodeURIComponent(cityName)}&key=${apiKey}&units=metric`;

    setLoading(true);
    setError("");

    axios.get(apiUrl)
      .then((response) => {
        setWeather(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to find weather. Please try again.");
        setLoading(false);
      });
  }

  useEffect(() => {
    search("London");
  }, []);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (city.trim()) {
      search(city.trim());
    }
  }

  function displayTemperature() {
    if (unit === "fahrenheit") {
      return Math.round(weather.temperature.current * 9 / 5 + 32);
    }

    return Math.round(weather.temperature.current);
  }

  return (
    <div className="Weather">
      <h1>Weather App</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="search"
          placeholder="Enter a city..."
          value={city}
          onChange={(event) => setCity(event.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          Search
        </button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {weather && (
        <div className="WeatherResult">
          <h2>{weather.city}</h2>

          <p>
            {new Date(weather.time * 1000).toLocaleString(
              "en-GB",
              {
                weekday: "long",
                hour: "2-digit",
                minute: "2-digit",
              }
            )}
          </p>

          <img
            className="current-icon"
            src={weather.condition.icon_url}
            alt={weather.condition.description}
          />

          <div className="temperature">
            {displayTemperature()}°
          </div>

          <div className="units">
            <button onClick={() => setUnit("celsius")}>
              °C
            </button>
            <button onClick={() => setUnit("fahrenheit")}>
              °F
            </button>
          </div>

          <ul>
            <li>{weather.condition.description}</li>
            <li>
              Humidity: {weather.temperature.humidity}%
            </li>
            <li>
              Wind: {Math.round(weather.wind.speed)} km/h
            </li>
          </ul>

          <WeatherForecast
            city={weather.city}
            apiKey={apiKey}
            unit={unit}
          />
        </div>
      )}
    </div>
  );
}