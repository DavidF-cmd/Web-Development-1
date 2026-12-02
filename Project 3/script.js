const apiKey = "0ccd8c7a0629e8ac9e29e86da14c2aac";

// Get HTML elements
const cityMenu = document.getElementById("cityMenu");
const citySearch = document.getElementById("citysearch");
const weatherData = document.getElementById("weatherdata");
const searchButton = document.getElementById("search");

// Store the selected city
let selectedCity = "Helsinki";

// Update selected city when dropdown changes
function selectCity() {

    selectedCity = cityMenu.value;

}

// Search button event
searchButton.addEventListener("click", function() {

    // Get the user's search input
    const searchQuery = citySearch.value.trim();

    // Only search if the input is not empty
    if (searchQuery) {
        getWeather(searchQuery);
    } else {
        weatherData.textContent = "Please enter a city name.";
    }

});

// Fetch and display weather data
async function getWeather(searchQuery) {

    // Use search query if provided, otherwise use selected dropdown city
    const city = searchQuery || selectedCity;

    // Display loading message
    weatherData.textContent = "Loading weather data...";

    try {

        // Sends the  GET request to OpenWeatherMap API
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&mode=xml&appid=${apiKey}`
        );

        // Checks if the response was successful
        if (!response.ok) {
            throw new Error("Weather data could not be loaded.");
        }

        // Reads the response as text
        const xmlData = await response.text();

        // Parses the  XML data
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlData, "text/xml");

        // Checks for any XML parsing errors
        if (xmlDoc.querySelector("parsererror")) {
            throw new Error("Invalid XML data received.");
        }

        // Extracts the  information from XML
        const cityName = xmlDoc.querySelector("city")?.getAttribute("name");

        const temperature = xmlDoc.querySelector("temperature")?.getAttribute("value");

        const humidity = xmlDoc.querySelector("humidity")?.getAttribute("value");

        const clouds = xmlDoc.querySelector("clouds")?.getAttribute("name");

        // Displays the weather information
        weatherData.replaceChildren();

        const heading = document.createElement("h2");
        heading.textContent = cityName || city;

        const temp = document.createElement("p");
        temp.textContent = `Temperature: ${temperature ?? "Unavailable"} °C`;

        const humid = document.createElement("p");
        humid.textContent = `Humidity: ${humidity ?? "Unavailable"}%`;

        const cloud = document.createElement("p");
        cloud.textContent = `Cloudiness: ${clouds ?? "Unavailable"}`;

        weatherData.append(heading, temp, humid, cloud);

    } catch (error) {

        // Handles any errors
        weatherData.textContent =
            "Error: " + error.message;

    }

}

// This function takes the inputted coordinates and launches an API request
$("#searchCoordinates").on("click", function() {

    const city = $("#geoLocation").val().trim();

    console.log("Searching for:", city);
// API request using jquery AJAX (done/fail)
    $.ajax({
        url: "https://api.openweathermap.org/geo/1.0/direct",
        type: "GET",
        dataType: "json",
        data: {
            q: city,
            limit: 5,
            appid: "0ccd8c7a0629e8ac9e29e86da14c2aac"
        }
    })
    .done(function(data) {

        console.log("API response:", data);

        if (data.length === 0) {
            $("#coordinates").text("City not found!");
            return;
        }

        const lat = data[0].lat;
        const lon = data[0].lon;

        $("#latitude").val(lat);
        $("#longitude").val(lon);

        $("#coordinates").text(
            "Latitude: " + lat + ", Longitude: " + lon
        );

    })
    .fail(function(xhr, status, error) {

        console.error("AJAX error:", error);
        console.log("Response:", xhr.responseText);

    });

});
//this function stores the coordinates
function getCoordinates() {

    const lat = $("#latitude").val().trim();
    const lon = $("#longitude").val().trim();

    if (lat === "" || lon === "") {
        alert("Please enter coordinates first!");
        return null;
    }

    return {
        lat: lat,
        lon: lon
    };
}
//this button provides the current weather
$("#fetchForecast").on("click", function() {

    updateCurrentWeather();

});

//this function updates the current weather
function updateCurrentWeather() {

    const coordinates = getCoordinates();

    if (!coordinates) return;
// API call
    $.ajax({
        url: "https://api.openweathermap.org/data/2.5/weather",
        type: "GET",
        dataType: "json",
        data: {
            lat: coordinates.lat,
            lon: coordinates.lon,
            appid: apiKey,
            units: "metric"
        }
    })
    .done(function(data) {

        $("#currentWeather").html(
            "<p>Temperature: " + data.main.temp + "°C</p>" +
            "<p>Weather: " + data.weather[0].description + "</p>" +
            "<p>Humidity: " + data.main.humidity + "%</p>"
        );

    })
    .fail(function(xhr, status, error) {
        console.error("Current weather error:", error);
    });

}
//button for the function
$("#fetchCurrent").on("click", function() {
    updateCurrentWeather();
});

//this is the function for the hourly forecast
function updateHourlyForecast() {

    const coordinates = getCoordinates();

    if (!coordinates) return;

    $.ajax({
        url: "https://api.openweathermap.org/data/2.5/forecast",
        type: "GET",
        dataType: "json",
        data: {
            lat: coordinates.lat,
            lon: coordinates.lon,
            appid: apiKey,
            units: "metric"
        }
    })
    .done(function(data) {

        let output = "";

        data.list.forEach(function(item) {

            output +=
                "<p>" +
                item.dt_txt + " - " +
                item.main.temp + "°C - " +
                item.weather[0].description +
                "</p>";

        });

        $("#hourlyForecast").html(output);

    })
    .fail(function(xhr, status, error) {
        console.error("Forecast error:", error);
        console.log(xhr.responseText);
    });

} 


// Button click listener 
$("#fetchHourly").on("click", function() {
    updateHourlyForecast();
});


//this is is the function for air pollution
function updateAirPollution() {

    const coordinates = getCoordinates();

    if (!coordinates) return;

    // AIR POLLUTION API
    $.ajax({
        url: "https://api.openweathermap.org/data/2.5/air_pollution",
        type: "GET",
        dataType: "json",
        data: {
            lat: coordinates.lat,
            lon: coordinates.lon,
            appid: apiKey
        }
    })
    .done(function(data) {

        const pollution = data.list[0];

        const aqi = pollution.main.aqi;
        const components = pollution.components;

        let airQuality = "";

        switch(aqi) {
            case 1:
                airQuality = "Good";
                break;
            case 2:
                airQuality = "Fair";
                break;
            case 3:
                airQuality = "Moderate";
                break;
            case 4:
                airQuality = "Poor";
                break;
            case 5:
                airQuality = "Very Poor";
                break;
        }

        let output =
            "<p>Air Quality: " + airQuality + "</p>" +
            "<p>Air Quality Index: " + aqi + "/5</p>" +
            "<p>Carbon Monoxide: " + components.co + " μg/m³</p>" +
            "<p>Nitrogen Dioxide: " + components.no2 + " μg/m³</p>" +
            "<p>Ozone: " + components.o3 + " μg/m³</p>" +
            "<p>PM2.5: " + components.pm2_5 + " μg/m³</p>" +
            "<p>PM10: " + components.pm10 + " μg/m³</p>";

        $("#airPollution").html(output);

    })
    .fail(function(xhr, status, error) {
        console.error("Air pollution error:", error);
    });

}
//this is the button that activates the function
$("#fetchPollution").on("click", function() {
    updateAirPollution();
});