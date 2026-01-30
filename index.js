const axios = require('axios');

const city = process.argv[2];

if (!city) {
  console.log('Usage: node index.js <city>');
  process.exit(1);
}

async function getWeather() {
  try {
    // Geocode the city to get latitude and longitude
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoResponse = await axios.get(geoUrl);
    const geoData = geoResponse.data;

    if (!geoData.results || geoData.results.length === 0) {
      console.log(`City "${city}" not found.`);
      return;
    }

    const { latitude, longitude, name } = geoData.results[0];

    // Fetch current weather
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`;
    const weatherResponse = await axios.get(weatherUrl);
    const weatherData = weatherResponse.data;

    const { temperature, weathercode, windspeed } = weatherData.current_weather;

    // Map weather code to description (simplified)
    const weatherDescriptions = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Fog',
      48: 'Depositing rime fog',
      51: 'Light drizzle',
      53: 'Moderate drizzle',
      55: 'Dense drizzle',
      56: 'Light freezing drizzle',
      57: 'Dense freezing drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      66: 'Light freezing rain',
      67: 'Heavy freezing rain',
      71: 'Slight snow fall',
      73: 'Moderate snow fall',
      75: 'Heavy snow fall',
      77: 'Snow grains',
      80: 'Slight rain showers',
      81: 'Moderate rain showers',
      82: 'Violent rain showers',
      85: 'Slight snow showers',
      86: 'Heavy snow showers',
      95: 'Thunderstorm',
      96: 'Thunderstorm with slight hail',
      99: 'Thunderstorm with heavy hail'
    };

    const description = weatherDescriptions[weathercode] || 'Unknown';

    console.log(`Weather in ${name}: ${temperature}°C, ${description}, Wind: ${windspeed} km/h`);
  } catch (error) {
    console.error('Error fetching weather data:', error.message);
  }
}

getWeather();