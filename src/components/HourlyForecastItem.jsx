function HourlyForecastItem({ time, temperature, icon }) {
  return (
    <div className="hourly-forecast-item">
      <div className="icon-hour">
        <img src={icon} alt="weather icon" className="weather-icon" />
        <p className="hour">{time}</p>
      </div>
      <p className="temp">{temperature}°</p>
    </div>
  );
}

export default HourlyForecastItem;
