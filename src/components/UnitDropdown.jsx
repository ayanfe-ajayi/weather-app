import UnitSection from "./UnitSection";
import "../styles/UnitDropdown.css";

function UnitSettingsDropdown({ units, onChange }) {
  const switchToImperial = () => {
    onChange({
      system: "imperial",
      temperature: "Fahrenheit (F)",
      wind: "mph",
      precipitation: "inches (in)",
    });
  };

  return (
    <div className="unit-dropdown">
      <button className="system-switch" onClick={switchToImperial}>
        Switch to imperial
      </button>

      <UnitSection
        title="Temperature"
        value={units.temperature}
        options={["Celcius (C)", "Fahrenheit (F)"]}
        onSelect={(val) => onChange({ ...units, temperature: val })}
      />

      <UnitSection
        title="Wind speed"
        value={units.wind}
        options={["km\\h", "mph"]}
        onSelect={(val) => onChange({ ...units, wind: val })}
      />

      <UnitSection
        title="Precipitation"
        value={units.precipitation}
        options={["millimeters (mm)", "inches (in)"]}
        onSelect={(val) => onChange({ ...units, precipitation: val })}
      />
    </div>
  );
}

export default UnitSettingsDropdown;
