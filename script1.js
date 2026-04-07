
async function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "24702a3ff2248732343c3553c6ddf1f2"; // Replace with your API key

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            document.getElementById("result").innerHTML = "City not found!";
            return;
        }

        document.getElementById("result").innerHTML = `
            <h2>${data.name}</h2>
            <p>🌡 Temperature: ${data.main.temp} °C</p>
            <p>🌥 Weather: ${data.weather[0].description}</p>
            <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
        `;
    } 
    catch (error) {
        document.getElementById("result").innerHTML = "Error fetching data!";
    }
}