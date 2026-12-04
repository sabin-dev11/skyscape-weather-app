
import { useEffect, useState } from 'react';

import CitySelector from '../components/CitySelector';
import WeatherCard from '../components/WeatherCard';
import { fetchWeather } from '../services/weatherApi';

// Available cities
const cities = [
  {
    name: 'Kathmandu',
    country: 'Nepal',
    latitude: 27.7172,
    longitude: 85.3240
  },
  {
    name: 'London',
    country: 'United Kingdom',
    latitude: 51.5072,
    longitude: -0.1276
  },
  {
    name: 'Tokyo',
    country: 'Japan',
    latitude: 35.6762,
    longitude: 139.6503
  },
  {
    name: 'New York',
    country: 'United States',
    latitude: 40.7128,
    longitude: -74.0060
  },
  {
    name: 'Sydney',
    country: 'Australia',
    latitude: -33.8688,
    longitude: 151.2093
  }
];

// Convert weather codes into readable conditions
function getWeatherCondition(code) {
  if (code === 0) return 'Clear Sky';
  if ([1, 2, 3].includes(code)) return 'Partly Cloudy';
  if ([45, 48].includes(code)) return 'Foggy';
  if ([51, 53, 55].includes(code)) return 'Drizzle';
  if ([61, 63, 65].includes(code)) return 'Rainy';
  if ([71, 73, 75].includes(code)) return 'Snowy';
  if ([80, 81, 82].includes(code)) return 'Rain Showers';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';

  return 'Unknown Conditions';
}

function Home() {
  const [selectedCity, setSelectedCity] = useState('Kathmandu');

  const [unit, setUnit] = useState(() => {
    return localStorage.getItem('skyscape-unit') || 'C';
  });

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch weather when the selected city changes
  useEffect(() => {
    let cancelled = false;

    async function loadWeather() {
      setLoading(true);
      setError('');

      const city = cities.find(
        (item) => item.name === selectedCity
      );

      try {
        const data = await fetchWeather(
          city.latitude,
          city.longitude
        );

        if (!cancelled) {
          setWeather(data.current);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadWeather();

    return () => {
      cancelled = true;
    };
  }, [selectedCity]);

  // Save temperature preference in Local Storage
  useEffect(() => {
    localStorage.setItem('skyscape-unit', unit);
  }, [unit]);

  // Convert Celsius to Fahrenheit
  const temperature = weather
    ? unit === 'C'
      ? weather.temperature_2m
      : (weather.temperature_2m * 9) / 5 + 32
    : null;

  const formatTemperature = (value) => {
    return Number(value).toFixed(1);
  };

  const handleUnitChange = () => {
    setUnit((previousUnit) =>
      previousUnit === 'C' ? 'F' : 'C'
    );
  };

  const currentCity = cities.find(
    (city) => city.name === selectedCity
  );

  return (
    <main className="home-container">

      <section className="dashboard-heading">
        <div>
          <p className="eyebrow">WEATHER INSIGHTS</p>
          <h1>Explore the Sky</h1>
          <p>Discover what's happening in your city today.</p>
        </div>

        <button
          className="unit-toggle"
          onClick={handleUnitChange}
          aria-label="Change temperature unit"
        >
          {unit === 'C' ? '°C / °F' : '°F / °C'}
        </button>
      </section>

      <section className="weather-panel">

        <div className="weather-panel-top">
          <div>
            <p className="eyebrow">CURRENT LOCATION</p>
            <h2>{currentCity.name}</h2>
            <p>{currentCity.country}</p>
          </div>

          <CitySelector
            cities={cities}
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
          />
        </div>

        {loading && (
          <p className="status-message">
            Gathering weather information...
          </p>
        )}

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        {!loading && !error && weather && (
          <>
            <div className="main-weather">
              <div>
                <p className="eyebrow">CURRENT TEMPERATURE</p>

                <h1>
                  {formatTemperature(temperature)}
                  <span>°{unit}</span>
                </h1>

                <p className="weather-condition">
                  {getWeatherCondition(weather.weather_code)}
                </p>
              </div>

              <div className="weather-illustration">
                {weather.weather_code === 0 ? '☀️' : '🌤️'}
              </div>
            </div>

            <div className="weather-grid">

              <WeatherCard
                icon="💧"
                title="Humidity"
                value={weather.relative_humidity_2m}
                unit="%"
                description="Air moisture level"
              />

              <WeatherCard
                icon="🌬️"
                title="Wind Speed"
                value={weather.wind_speed_10m}
                unit=" km/h"
                description="Current wind movement"
              />

              <WeatherCard
                icon="🌡️"
                title="Feels Like"
                value={formatTemperature(
                  unit === 'C'
                    ? weather.apparent_temperature
                    : (weather.apparent_temperature * 9) / 5 + 32
                )}
                unit={`°${unit}`}
                description="Perceived temperature"
              />

            </div>

            <p className="weather-footer">
              Weather data for {currentCity.name} ·
              Updated: {weather.time.replace('T', ' ')}
            </p>
          </>
        )}

      </section>

    </main>
  );
}

export default Home;
