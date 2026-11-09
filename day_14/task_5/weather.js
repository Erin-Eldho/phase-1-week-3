const DEFAULT_CITY = "Coimbatore";
const CACHE_DURATION = 10 * 60 * 1000;

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const citySelect = document.getElementById("city-select");

const loading = document.getElementById("loading");
const weatherInfo = document.getElementById("weather-info");
const errorMessage = document.getElementById("error-message");

const cityName = document.getElementById("city-name");
const weatherDescription = document.getElementById("weather-description");
const temperature = document.getElementById("temperature");
const windSpeed = document.getElementById("wind-speed");

/* Weather code descriptions */
const weatherCodes = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snowfall",
    73: "Moderate snowfall",
    75: "Heavy snowfall",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    97: "Heavy thunderstorm",
    99: "Thunderstorm with heavy hail"
};

/* Show loading skeleton */
function showLoading() {
    loading.hidden = false;
    weatherInfo.hidden = true;
    errorMessage.textContent = "";
}

/* Hide loading skeleton */
function hideLoading() {
    loading.hidden = true;
}

/* Search cities using Open-Meteo Geocoding API */
async function searchCities(city) {
    errorMessage.textContent = "";
    citySelect.hidden = true;
    try {
        const url = `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=5&language=en&format=json`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Unable to search for cities.");
        }
        const data = await response.json();
        if (!data.results || data.results.length === 0) {
            weatherInfo.hidden = true;
            throw new Error("No matching cities found.");
        }
        citySelect.innerHTML = '<option value="">Select a city</option>';

        data.results.forEach((city) => {
            const option = document.createElement("option");
            option.value = JSON.stringify({
                name: city.name,
                latitude: city.latitude,
                longitude: city.longitude
            });
            option.textContent = [
                city.name,
                city.admin1,
                city.country
            ].filter(Boolean).join(", ");
            citySelect.appendChild(option);
        });
        citySelect.hidden = false;
    } catch (error) {
        errorMessage.textContent = error.message;
    }
}

/* Fetch weather for the selected city */
async function fetchWeather(city) {
    const cacheKey = `weather_${city.latitude}_${city.longitude}`;
    showLoading();
    try {
        // Check sessionStorage cache
        const cachedData = sessionStorage.getItem(cacheKey);
        if (cachedData) {
            const cached = JSON.parse(cachedData);

            if (Date.now() - cached.timestamp < CACHE_DURATION) {
                displayWeather(city.name, cached.data);
                return;
            }
        }

        // Fetch current weather
        const params = new URLSearchParams({
            latitude: city.latitude,
            longitude: city.longitude,
            current: "temperature_2m,wind_speed_10m,weather_code",
            timezone: "auto"
        });

        const response = await fetch(`${WEATHER_URL}?${params}`);
        if (!response.ok) {
            throw new Error("Unable to fetch weather data.");
        }
        const data = await response.json();
        if (!data.current) {
            throw new Error("Weather data is unavailable.");
        }

        // Save weather data in sessionStorage
        sessionStorage.setItem(cacheKey, JSON.stringify({
            timestamp: Date.now(),
            data: data.current
        }));
        displayWeather(city.name, data.current);
    } catch (error) {
        hideLoading();
        weatherInfo.hidden = true;
        errorMessage.textContent = error.message;
    }
}

/* Display weather information */
function displayWeather(city, data) {
    hideLoading();
    cityName.textContent = city;
    temperature.textContent =
        `${data.temperature_2m} °C`;
    windSpeed.textContent =
        `${data.wind_speed_10m} km/h`;
    weatherDescription.textContent =
        weatherCodes[data.weather_code] || "Unknown weather condition";
    weatherInfo.hidden = false;
}

/* Handle city search form */
searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        searchCities(city);
    }
});

/* Fetch weather when a city is selected */
citySelect.addEventListener("change", () => {
    if (!citySelect.value) {
        return;
    }
    const city = JSON.parse(citySelect.value);
    fetchWeather(city);
});

/* Load default city */
async function initializeWeather() {
    await searchCities(DEFAULT_CITY);
    if (citySelect.options.length > 1) {
        citySelect.selectedIndex = 1;
        const defaultCity = JSON.parse(citySelect.value);
        fetchWeather(defaultCity);
    }
}

initializeWeather();
