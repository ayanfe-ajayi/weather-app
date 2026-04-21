import searchIcon from "../assets/icon-search.svg";
import { useState, useRef, useEffect } from "react";
import RecentSearchDropdown from "./RecentSearchDropDown";
import "../styles/SearchBar.css";

function SearchBar({ recentSearches, onSearch }) {
  const [query, setQuery] = useState("Berlin");
  const [isopen, setIsOpen] = useState(false);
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

  const submitSearch = (value) => {
    if (!value.trim()) return;
    onSearch(value.trim());
    setIsOpen(false);
  };

  return (
    <div className="search-bar-container">
      <p className="search-heading">How's the sky looking today?</p>
      <div ref={wrapperRef} className="wrapper">
        <div className="search-bar">
          <label htmlFor="search-input" className="search-bar-wrapper">
            <img src={searchIcon} alt="search icon" className="search-icon" />
            <input
              id="search-input"
              type="text"
              placeholder="Search for a city..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitSearch(query);
              }}
            />
          </label>

          {isopen && recentSearches.length > 0 && (
            <RecentSearchDropdown
              cities={recentSearches}
              onSelect={(city) => {
                submitSearch(city);
                setQuery(city);
              }}
            />
          )}
        </div>

        <button className="search-button" onClick={() => submitSearch(query)}>
          Search
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
