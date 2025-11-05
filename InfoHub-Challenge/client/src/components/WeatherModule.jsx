import { useState, useEffect } from "react";
import axios from "axios";

function WeatherModule() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("/api/weather?city=London")
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load weather data");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading weather...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold">Weather in {data.city}</h2>
      <p>🌡️ {data.temp}°C</p>
      <p>☁️ {data.description}</p>
    </div>
  );
}

export default WeatherModule;
