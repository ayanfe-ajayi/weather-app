import WeatherDetailItem from "./WeatherDetailItem";
import "../styles/WeatherDetails.css";

function WeatherDetails({ weatherData }) {
  const details = [
    {
      label: "Feels Like",
      value: `${weatherData.weather?.current?.apparent_temperature}°`,
    },
    {
      label: "Humidity",
      value: `${weatherData.weather?.current?.relativehumidity_2m}%`,
    },
    {
      label: "Wind Speed",
      value: `${weatherData.weather?.current?.wind_speed_10m} ${weatherData.weather?.current_units?.wind_speed_10m === "km/h" ? "km/h" : "mph"}`,
    },
    {
      label: "Precipitation",
      value: `${weatherData.weather?.current?.precipitation} ${weatherData.weather?.current_units?.precipitation === "mm" ? "mm" : "in"}`,
    },
  ];
  return (
    <div className="weather-details">
      {details.map((detail, index) => (
        <WeatherDetailItem
          key={index}
          label={detail.label}
          value={detail.value}
        />
      ))}
    </div>
  );
}

export default WeatherDetails;
