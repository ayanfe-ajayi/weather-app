import checkmarkIcon from "../assets/icon-checkmark.svg";

export default function UnitSection({ title, value, options, onSelect }) {
  return (
    <div className="unit-section">
      <p className="unit-title">{title}</p>

      <div className="unit-options">
        {options.map((option) => (
          <button
            key={option}
            className={value === option ? "active" : ""}
            onClick={() => onSelect(option)}
          >
            {option}
            {value === option && (
              <img src={checkmarkIcon} alt="selected" className="checkmark" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
