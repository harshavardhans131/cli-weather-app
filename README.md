# CLI Weather App

A simple command-line interface application that fetches and displays the current weather for a given city using the free Open-Meteo API.

## Installation

1. Clone the repository.
2. Navigate to the project directory.
3. Install dependencies: `npm install`

## Usage

Run the app with a city name as an argument:

```bash
node index.js "London"
```

Example output:
```
Weather in London: 6.3°C, Slight rain, Wind: 12 km/h
```

## Features

- Fetches current weather data asynchronously.
- Handles geocoding to convert city names to coordinates.
- Displays temperature, weather description, and wind speed.
- Graceful error handling for invalid cities or API failures.

## API

This app uses the Open-Meteo API, which is free and requires no API key.

- Geocoding: https://geocoding-api.open-meteo.com/
- Weather: https://api.open-meteo.com/

## Dependencies

- axios: For making HTTP requests.