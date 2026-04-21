import logo from "../assets/logo.svg";
import dropdownIcon from "../assets/icon-dropdown.svg";
import unitIcon from "../assets/icon-units.svg";
import "../styles/Navbar.css";
import UnitSettingsDropdown from "./UnitDropdown";
import { useState } from "react";

function Navbar({ units, onUnitsChange }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  return (
    <nav className="navbar">
      <div>
        <img src={logo} alt="Weather App Logo" className="logo" />
      </div>

      <button
        onClick={() => setIsDropdownOpen((prev) => !prev)}
        className="dropdown-menu"
      >
        <img src={unitIcon} alt="unit menu icon" className="unit-icon" />
        <span className="unit-text">Units</span>
        <img src={dropdownIcon} alt="dropdown icon" className="dropdown-icon" />
      </button>

      {isDropdownOpen && (
        <UnitSettingsDropdown units={units} onChange={onUnitsChange} />
      )}
    </nav>
  );
}

export default Navbar;
