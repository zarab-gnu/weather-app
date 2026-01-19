const API_KEY = "afb27aaf9129f36d60e0006a4fb4c4ae";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

//Function to get weather data for a city
function getWeather(city) {
  const url =
    "https://api.openweathermap.org/data/2.5/weather?q=" +
    city +
    "&appid=" +
    API_KEY +
    "&units=metric";

  //make the API request
  fetch(url)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("City not found"); //if city is invalid or api fails
      }
      return response.json();
    })
    .then(function (data) {
      displayWeather(data);
    })
    .catch(function (error) {
      weatherResult.innerHTML = "<p>" + error.message + "</p>";
    });
}

//to display weather data on the webpage
function displayWeather(data) {
  weatherResult.innerHTML =
    "<h3>" +
    data.name +
    "</h3>" +
    "<p>Temperature: " +
    data.main.temp +
    " °C</p>" +
    "<p>Condition: " +
    data.weather[0].description +
    "</p>" +
    "<p>Humidity: " +
    data.main.humidity +
    "%</p>";
}

searchBtn.addEventListener("click", function () {
  const city = cityInput.value.trim();
  getWeather(city);
});
