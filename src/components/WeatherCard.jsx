
function WeatherCard({ icon, title, value, unit, description }) {
  return (
    <div className="weather-card">
      <div className="weather-card-icon">{icon}</div>

      <div className="weather-card-info">
        <p className="weather-card-title">{title}</p>

        <h2>
          {value}
          <span>{unit}</span>
        </h2>

        <p className="weather-card-description">
          {description}
        </p>
      </div>
    </div>
  );
}

export default WeatherCard;
