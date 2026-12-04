
# SKYSCAPE – Your Weather, Your World 🌤️

SKYSCAPE is a responsive weather application built using React. It allows users to explore current weather conditions in different cities around the world.

## Features

- Displays current weather information automatically.
- Supports five global cities:
  - Kathmandu
  - London
  - Tokyo
  - New York
  - Sydney
- Shows temperature, humidity, wind speed, and feels-like temperature.
- Allows users to switch between Celsius and Fahrenheit.
- Saves temperature preferences using Browser Local Storage.
- Includes Home, About, and Contact pages.
- Provides responsive layouts for desktop, tablet, and mobile devices.

## Technologies Used

- React.js
- JavaScript
- Vite
- React Router DOM
- CSS3
- Open-Meteo Weather API
- Browser Local Storage

## Weather API

SKYSCAPE uses the Open-Meteo API to retrieve current weather information.

API endpoint:

https://api.open-meteo.com/v1/forecast

The application retrieves temperature, relative humidity, apparent temperature, weather codes, and wind speed using geographic coordinates.

Open-Meteo does not require an API key for this student project, so no environment variables are needed.

API documentation:
https://open-meteo.com/en/docs

## Installation and Setup

1. Clone the repository:

  git clone https://github.com/sabin-dev11/skyscape-weather-app.git

2. Navigate to the project folder:

   cd skyscape

3. Install dependencies:

   npm install

4. Start the development server:

   npm run dev

5. Open the local URL displayed in your terminal.

## Application Routes

| Route | Description |
|---|---|
| / | Weather dashboard |
| /about | Project information |
| /contact | Contact form |

## Local Storage

The application uses Browser Local Storage to remember the user's preferred temperature unit.

Storage key:

skyscape-unit

## Author

Developed as an academic React web development project.
