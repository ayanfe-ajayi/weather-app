import background from "../assets/bg-today-large.svg";
import "../styles/WeatherCard.css";
import { getWeatherIcon } from "../utils/weatherIcons";

function WeatherCard({ data }) {
  const { location, weather } = data;
  const { name, country } = location;
  const temperature = weather.current.temperature_2m;
  const weatherCode = weather.current.weathercode;

  function formatDate(date = new Date()) {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(date);
  }

  const weatherIcon = getWeatherIcon(weatherCode);

  const dateString = formatDate();

  return (
    <div className="weather-card">
      <img
        src={background}
        alt="weather card background"
        className="background"
      />
      <div className="location">
        <p className="city">
          {name}, {country}
        </p>
        <p className="date">{dateString}</p>
      </div>

      <div className="weather-main">
        <img src={weatherIcon} alt="weather icon" />
        <p className="temperature">{Math.round(temperature)}°</p>
      </div>
    </div>
  );
}

export default WeatherCard;
