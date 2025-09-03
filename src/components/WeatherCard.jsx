// import { useState } from "react";
import { Search, MapPin, Wind, Thermometer, Cloud, Sun, CloudRain, Snowflake, Zap } from "lucide-react";

// Weather condition mapping
const getWeatherIcon = (code) => {
  if (code === 0) return <Sun className="w-16 h-16 text-yellow-300" />;
  if (code >= 1 && code <= 3) return <Cloud className="w-16 h-16 text-gray-300" />;
  if (code >= 51 && code <= 67) return <CloudRain className="w-16 h-16 text-blue-300" />;
  if (code >= 71 && code <= 77) return <Snowflake className="w-16 h-16 text-blue-200" />;
  if (code >= 80 && code <= 82) return <CloudRain className="w-16 h-16 text-blue-400" />;
  if (code >= 95 && code <= 99) return <Zap className="w-16 h-16 text-purple-300" />;
  return <Cloud className="w-16 h-16 text-gray-300" />;
};

const getWeatherDescription = (code) => {
  const descriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    95: "Thunderstorm",
    96: "Thunderstorm with hail",
    99: "Thunderstorm with heavy hail"
  };
  return descriptions[code] || "Unknown";
};

export default function WeatherCard({ weather }) {
  return (
    <div className="bg-gradient-to-br from-white/25 to-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 transform transition-all duration-500 hover:scale-103">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <MapPin className="w-5 h-5 text-white/80" />
          <h2 className="text-2xl font-bold text-white">
            {weather.city}, {weather.country}
          </h2>
        </div>
        <p className="text-white/70 text-sm">{getWeatherDescription(weather.condition)}</p>
      </div>

      <div className="flex items-center justify-center mb-8">
        <div className="animate-bounce">
          {getWeatherIcon(weather.condition)}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white/10 rounded-2xl p-4 text-center backdrop-blur-sm border border-white/10">
          <Thermometer className="w-8 h-8 text-red-300 mx-auto mb-2" />
          <p className="text-3xl font-bold text-white mb-1">{weather.temp}°C</p>
          <p className="text-white/60 text-sm">Temperature</p>
        </div>
        
        <div className="bg-white/10 rounded-2xl p-4 text-center backdrop-blur-sm border border-white/10">
          <Wind className="w-8 h-8 text-blue-300 mx-auto mb-2" />
          <p className="text-3xl font-bold text-white mb-1">{weather.wind}</p>
          <p className="text-white/60 text-sm">km/h</p>
        </div>
      </div>
    </div>
  );
};
