
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function WeatherForecast(props: {
  city: string;
  apiKey: string;
  unit: string;
}) {
  const [forecast, setForecast] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setForecast([]);
    setError("");

    let apiUrl = `https://api.shecodes.io/weather/v1/forecast?query=${encodeURIComponent(props.city)}&key=${props.apiKey}&units=metric`;

    let active = true;

    axios.get(apiUrl)
      .then((response) => {
        if (active) {
          setForecast(response.data.daily.slice(0, 5));
        }
      })
      .catch(() => {
        if (active) {
          setError("Unable to load forecast.");
        }
      });

    return () => {
      active = false;
    };
  }, [props.city, props.apiKey]);

  function formatDay(timestamp: number) {
    return new Date(timestamp * 1000).toLocaleDateString(
      "en-GB",
      { weekday: "short" }
    );
  }

  function temperature(value: number) {
    if (props.unit === "fahrenheit") {
      return Math.round(value * 9 / 5 + 32);
    }

    return Math.round(value);
  }

  return (
    <div className="WeatherForecast">
      <h3>5-day forecast</h3>

      {error && <p>{error}</p>}

      <div className="forecast-grid">
        {forecast.map((day) => (
          <div className="forecast-day" key={day.time}>
            <div className="forecast-date">
              {formatDay(day.time)}
            </div>

            <img
              src={day.condition.icon_url}
              alt={day.condition.description}
            />

            <div>
              <span className="forecast-max">
                {temperature(day.temperature.maximum)}°
              </span>
              <span className="forecast-min">
                {temperature(day.temperature.minimum)}°
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
