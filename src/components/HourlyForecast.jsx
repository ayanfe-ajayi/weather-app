import HourlyForecastDropdown from "./HourlyForecastDropdown";
import HourlyForecastItem from "./HourlyForecastItem";
import { getWeatherIcon } from "../utils/weatherIcons";
import { groupHourlyByDay } from "../utils/groupByHours";
import { useEffect, useState } from "react";

import "../styles/HourlyForecast.css";

function HourlyForecast({ hourlyData }) {
  const [selectedDay, setSelectedDay] = useState(null);
  const groupedHourly = hourlyData ? groupHourlyByDay(hourlyData) : {};
  const days = Object.keys(groupedHourly);

  useEffect(() => {
    if (days.length && !selectedDay) {
      setSelectedDay(days[0]);
    }
  }, [days]);

  if (!hourlyData) {
    return null;
  }

  const hours = groupedHourly[selectedDay] || [];

  const selectedHourlyData = hours;

  return (
    <div className="hourly-forecast">
      <div className="hourly-forecast-header">
        <p className="hourly-forecast-title">Hourly Forecast</p>
        <HourlyForecastDropdown
          days={days}
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
        />
      </div>
      <div className="hourly-forecast-item-wrapper">
        {selectedHourlyData.map((hour, index) => (
          <HourlyForecastItem
            key={index}
            time={new Date(hour.time).toLocaleTimeString([], {
              hour: "numeric",
              hour12: true,
            })}
            temperature={Math.round(hour.temperature)}
            icon={getWeatherIcon(hour.weathercode)}
          />
        ))}
      </div>
    </div>
  );
}

export default HourlyForecast;
