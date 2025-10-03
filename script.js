const apiKey = "9dafb2b12c0cf6f64777406c35b4bf98";  // Replace with your OpenWeatherMap API key
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const forecastDiv = document.getElementById("forecast");

// Event: Search by city
searchBtn.addEventListener("click", () => {
  const city = cityInput.value;
  if (city) {
    getWeather(city);
    getForecast(city);
  }
});

// Event: Use current location
locationBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getWeatherByCoords(lat, lon);
        getForecastByCoords(lat, lon);
      },
      error => {
        alert("Location access denied. Please allow it.");
      }
    );
  } else {
    alert("Geolocation not supported in your browser.");
  }
});

// Fetch current weather by city
async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
  const response = await fetch(url);
  const data = await response.json();
  displayWeather(data);
}

// Fetch forecast by city
async function getForecast(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;
  const response = await fetch(url);
  const data = await response.json();
  displayForecast(data);
}

// Fetch weather by coordinates
async function getWeatherByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
  const response = await fetch(url);
  const data = await response.json();
  displayWeather(data);
}

// Fetch forecast by coordinates
async function getForecastByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
  const response = await fetch(url);
  const data = await response.json();
  displayForecast(data);
}

// Display current weather
function displayWeather(data) {
  if (data.cod === 200) {
    weatherResult.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡️ Temp: ${data.main.temp}°C</p>
      <p>☁️ ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬️ Wind: ${data.wind.speed} m/s</p>
    `;
  } else {
    weatherResult.innerHTML = `<p>City not found</p>`;
  }
}

// Display forecast
function displayForecast(data) {
  forecastDiv.innerHTML = "<h3>5-Day Forecast</h3>";
  
  const forecastItems = data.list.filter(item => item.dt_txt.includes("12:00:00"));
  
  forecastItems.forEach(day => {
    forecastDiv.innerHTML += `
      <div>
        <p><b>${day.dt_txt.split(" ")[0]}</b></p>
        <p>🌡️ ${day.main.temp}°C</p>
        <p>☁️ ${day.weather[0].description}</p>
      </div>
    `;
  });
}
