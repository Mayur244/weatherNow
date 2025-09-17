import { useState } from "react";
import WeatherCard from "../components/WeatherCard";

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError("");
      setWeather(null);

      // Step 1: Get coordinates
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();
      console.log("GeoData :", geoData);

      if (!geoData.results || geoData.results.length === 0) {
        setError("❌ City not found");
        setLoading(false);
        return;
      }

      const { latitude, longitude } = geoData.results[0];

      // Step 2: Get weather
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        temp: weatherData.current_weather.temperature,
        wind: weatherData.current_weather.windspeed,
        condition: weatherData.current_weather.weathercode,
        city: geoData.results[0].name,
        country: geoData.results[0].country,
      });

      setLoading(false);
    } catch (err) {
      setError("⚠️ Failed to fetch weather");
      setLoading(false);
    }
  };

  return (
    <div className="bg-blue-300 rounded-3xl p-6 shadow-2xl w-full max-w-md">
      <h1 className="text-3xl font-extrabold text-white mb-6 text-center drop-shadow">
        Weather Now
      </h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 p-3 rounded-2xl outline-none border border-white/30 shadow-inner text-black"
        />
        <button
          onClick={fetchWeather}
          className="bg-transparent text-white px-5 py-3 rounded-2xl font-semibold shadow-lg border border-white/30 cursor-pointer"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-white text-center animate-pulse">Loading...</p>}
      {error && <p className="text-red-200 text-center">{error}</p>}
      {weather && (
        <div className="animate-fadeIn">
          <WeatherCard weather={weather} />
        </div>
      )}
    </div>
  );
}
