import { useState } from "react";
import "../SearchBar.css";

const suggestionsList = [
  "Apple",
  "Banana",
  "Orange",
  "Mango",
  "Pineapple",
  "Strawberry",
  "Watermelon",
  "Grapes",
  "Blueberry",
  "Papaya",
];

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const [showSuggestion, setShowSuggestion] = useState(false);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 0) {
      const filtered = suggestionsList.filter((item) =>
        item.toLowerCase().includes(value.toLowerCase()),
      );
      setFilteredSuggestions(filtered);
      setShowSuggestion(true);
    } else {
      setFilteredSuggestions([]);
      setShowSuggestion(false);
    }
  };

  const handleSelect = (value) => {
    setQuery(value);
    setShowSuggestion(false);
  };
  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Search Fruits..."
        value={query}
        onChange={handleChange}
        onFocus={() => query && setShowSuggestion(true)}
        onBlur={() => setTimeout(() => setShowSuggestion(false), 300)}
      />
      {showSuggestion && (
        <ul className="suggestions-list">
          {filteredSuggestions.length > 0 ? (
            filteredSuggestions.map((item, index) => (
              <li
                key={index}
                onClick={() => handleSelect(item)}
                className="suggestion-item"
              >
                {item}
              </li>
            ))
          ) : (
            <li className="no-suggestions">No suggestions found</li>
          )}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
