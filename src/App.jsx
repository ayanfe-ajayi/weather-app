import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/navbar";
import SearchBar from "./components/SearchBar";
import { getWeatherByCity } from "./services/WeatherService";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDetails";
import DailyForecast from "./components/DailyForecast";
import HourlyForecast from "./components/HourlyForecast";
import ErrorPage from "./components/ErrorPage";
import Skeleton from "./components/Skeleton";

function App() {
  function getRecentSearches() {
    const saved = localStorage.getItem("recentSearches");
    return saved ? JSON.parse(saved) : [];
  }

  const [recentSearches, setRecentSearches] = useState(getRecentSearches());

  const [units, setUnits] = useState({
    system: "metric",
    temperature: "Celcius (C)",
    wind: "km\\h",
    precipitation: "millimeters (mm)",
  });

  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!weatherData) return;
    handleSearch(weatherData.location.name);
  }, [units]);

  async function handleSearch(city) {
    try {
      setLoading(true);
      setError(null);

      const weatherData = await getWeatherByCity(city, units);
      setWeatherData(weatherData);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }

    setRecentSearches((prev) => {
      const updatedSearches = [
        city,
        ...prev.filter((c) => c.toLowerCase() !== city.toLowerCase()),
      ];
      localStorage.setItem(
        "recentSearches",
        JSON.stringify(updatedSearches.slice(0, 4)),
      );
      return updatedSearches.slice(0, 4);
    });
  }

  return (
    <div className="app">
      <Navbar units={units} onUnitsChange={setUnits} />
      {error && <ErrorPage message={error} />}

      {!error && (
        <SearchBar recentSearches={recentSearches} onSearch={handleSearch} />
      )}
      {loading && <Skeleton />}

      {!loading && !error && weatherData && (
        <div className="weather-content">
          <WeatherCard data={weatherData} />
          <WeatherDetails weatherData={weatherData} />

          <DailyForecast weatherData={weatherData} />
          <HourlyForecast hourlyData={weatherData.weather.hourly} />
        </div>
      )}
    </div>
  );
}

export default App;
