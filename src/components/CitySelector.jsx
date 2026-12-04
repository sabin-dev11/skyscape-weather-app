
function CitySelector({ cities, selectedCity, onCityChange }) {
  return (
    <div className="city-selector">
      <label htmlFor="city-select">
        Explore weather in
      </label>

      <select
        id="city-select"
        value={selectedCity}
        onChange={(event) => onCityChange(event.target.value)}
      >
        {cities.map((city) => (
          <option key={city.name} value={city.name}>
            {city.name}, {city.country}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CitySelector;
