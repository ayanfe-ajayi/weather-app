import { getWeatherIcon } from "../utils/weatherIcons";

function DailyForecastItem({ day, maxTemp, minTemp, weatherCode }) {
  const weatherIcon = getWeatherIcon(weatherCode);
  return (
    <div className="daily-forecast-item">
      <div className="day">{day}</div>
      <img src={weatherIcon} alt="weather icon" className="weather-icon" />
      <div className="temp-range">
        <span className="max-temp">{maxTemp}°</span>
        <span className="min-temp">{minTemp}°</span>
      </div>
    </div>
  );
}

export default DailyForecastItem;
