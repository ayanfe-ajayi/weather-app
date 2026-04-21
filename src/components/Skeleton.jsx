import loadingIcon from "../assets/icon-loading.svg";
import "../styles/Skeleton.css";
import WeatherDetailItem from "./WeatherDetailItem";
import dropDownIcon from "../assets/icon-dropdown.svg";
function Skeleton() {
  return (
    <div className="skeleton">
      <div className="weather-card-skeleton">
        <img src={loadingIcon} alt="Loading" className="loading-icon" />
        <p>Loading...</p>
      </div>
      <div className="weather-details-skeleton">
        <WeatherDetailItem label="Feels Like" value="-" />
        <WeatherDetailItem label="Humidity" value="-" />
        <WeatherDetailItem label="Wind Speed" value="-" />
        <WeatherDetailItem label="Precipitation" value="-" />
      </div>

      <div className="daily-forecast-skeleton">
        <p className="daily-forecast-title">Daily Forecast</p>
        <div className="daily-forecast-item-wrapper">
          <div className="daily-forecast-item"></div>
          <div className="daily-forecast-item"></div>
          <div className="daily-forecast-item"></div>
          <div className="daily-forecast-item"></div>
          <div className="daily-forecast-item"></div>
          <div className="daily-forecast-item"></div>
          <div className="daily-forecast-item"></div>
        </div>
      </div>

      <div className="hourly-forecast-skeleton">
        <div className="hourly-forecast-header">
          <p className="hourly-forecast-title">Hourly Forecast</p>
          <div className="dropdown">
            <button>
              {"-"}
              <span>
                <img
                  src={dropDownIcon}
                  alt="Dropdown"
                  className="dropdown-icon"
                />
              </span>
            </button>
          </div>
        </div>
        <div className="hourly-forecast-item-wrapper">
          <div className="hourly-forecast-item"></div>
          <div className="hourly-forecast-item"></div>
          <div className="hourly-forecast-item"></div>
          <div className="hourly-forecast-item"></div>
          <div className="hourly-forecast-item"></div>
          <div className="hourly-forecast-item"></div>
          <div className="hourly-forecast-item"></div>
          <div className="hourly-forecast-item"></div>
        </div>
      </div>
    </div>
  );
}

export default Skeleton;
