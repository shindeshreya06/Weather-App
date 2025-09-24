async function getWeather() {
    const city = document.getElementById('cityInput').value;
    const apiKey = '41f10f9d511c4a85bfe144930250208';  // Your WeatherAPI key
    const apiUrl = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error("City not found or API error");
        }

        const data = await response.json();
        
        const weatherHtml = `
            <h2>${data.location.name}, ${data.location.country}</h2>
            <p>Temperature: ${data.current.temp_c}°C</p>
            <p>Condition: ${data.current.condition.text}</p>
            <img src="https:${data.current.condition.icon}" alt="Weather Icon">
            <p>Humidity: ${data.current.humidity}%</p>
            <p>Wind: ${data.current.wind_kph} kph</p>
            <p>Air Quality Index (PM2.5): ${data.current.air_quality.pm2_5.toFixed(2)}</p>
        `;

        document.getElementById('weatherResult').innerHTML = weatherHtml;

    } catch (error) {
        document.getElementById('weatherResult').innerHTML = `<p>${error.message}</p>`;
    }
}
