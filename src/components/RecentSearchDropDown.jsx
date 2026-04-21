function RecentSearchDropDown({ cities, onSelect }) {
  return (
    <ul className="recent-dropdown">
      {cities.map((city) => (
        <li key={city} onClick={() => onSelect(city)}>
          {city}
        </li>
      ))}
    </ul>
  );
}

export default RecentSearchDropDown;
