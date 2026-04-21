import DailyForecastItem from "./DailyForecastItem";
import "../styles/DailyForecast.css";

function DailyForecast({ weatherData }) {
  const getDay = (time) => {
    return new Date(time).toLocaleDateString("en-US", { weekday: "short" });
  };

  let dailyData = [];

  for (let i = 0; i < weatherData.weather.daily.time.length; i++) {
    dailyData.push({
      time: getDay(weatherData.weather.daily.time[i]),
      maxTemp: Math.round(weatherData.weather.daily.temperature_2m_max[i]),
      minTemp: Math.round(weatherData.weather.daily.temperature_2m_min[i]),
      weatherCode: weatherData.weather.daily.weathercode[i],
    });
  }

  return (
    <div className="daily-forecast">
      <p className="daily-forecast-title">Daily Forecast</p>
      <div className="daily-forecast-item-wrapper">
        {dailyData.map((day, index) => (
          <DailyForecastItem
            key={index}
            day={day.time}
            maxTemp={day.maxTemp}
            minTemp={day.minTemp}
            weatherCode={day.weatherCode}
          />
        ))}
      </div>
    </div>
  );
}

export default DailyForecast;
