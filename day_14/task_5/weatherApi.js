// WEATHER API MODULE
const WeatherAPI = {
    // Search cities using Open-Meteo Geocoding API
    async searchCities(url) {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Unable to search for cities.");
        }
        return response.json();
    },

    // Fetch current weather data
    async getWeather(url) {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Unable to fetch weather data.");
        }
        return response.json();
    }
};

// Support browser usage and CommonJS Jest tests
if (typeof module !== "undefined" && module.exports) {
    module.exports = WeatherAPI;
} else {
    window.WeatherAPI = WeatherAPI;
}
