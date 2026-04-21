import { useState, useRef, useEffect } from "react";
import dropDownIcon from "../assets/icon-dropdown.svg";

function HourlyForecastDropdown({ days, selectedDay, onSelectDay }) {
  const [isOpen, setIsOpen] = useState(false);

  const wrapperRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="dropdown">
      <button onClick={() => setIsOpen(!isOpen)}>
        {new Date(selectedDay).toLocaleDateString("en-US", { weekday: "long" })}
        <span>
          <img src={dropDownIcon} alt="Dropdown" className="dropdown-icon" />
        </span>
      </button>
      {isOpen && (
        <div className="hourly-forecast-dropdown">
          {days.map((day) => (
            <div
              className={day === selectedDay ? "active" : ""}
              key={day}
              onClick={() => {
                onSelectDay(day);
                setIsOpen(false);
              }}
            >
              {new Date(day).toLocaleDateString("en-US", { weekday: "long" })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HourlyForecastDropdown;
