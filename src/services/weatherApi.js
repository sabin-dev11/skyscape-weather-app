
const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";

export async function fetchWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "weather_code",
      "wind_speed_10m"
    ].join(","),
    timezone: "auto"
  });

  const response = await fetch(
    `${WEATHER_API_URL}?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Unable to retrieve weather information.");
  }

  const data = await response.json();

  return data;
}
