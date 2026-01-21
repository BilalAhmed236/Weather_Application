const cityInput = document.querySelector('.city-input');
const searchBtn = document.querySelector('.search-btn');

const apiKey = '7e1b2c1102b59553ddcb73b95087f450';


const weatherSection = document.querySelector('.weather-info');
const notFoundSection = document.querySelector('.not-found');
const searchMessageSection = document.querySelector('.search-city');

const countryTxt = document.querySelector('.country-txt');
const dateTxt = document.querySelector('.current-date-txt');
const tempTxt = document.querySelector('.tem-txt');
const conditionTxt = document.querySelector('.conditon-txt');
const humidityTxt = document.querySelector('.Humiditi-value-txt');
const windTxt = document.querySelector('.wind-value-txt');
const forecastContainer = document.querySelector('.forecast-items-container');

searchBtn.addEventListener('click', () => {
    if (cityInput.value.trim() !== "") {
        updateWeatherInfo(cityInput.value);
        cityInput.value = "";
        cityInput.blur();
    }
});

cityInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && cityInput.value.trim() !== "") {
        updateWeatherInfo(cityInput.value);
        cityInput.value = "";
        cityInput.blur();
    }
});

async function getFetchData(endpoint, city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/${endpoint}?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error("City not found");
        }
        return await response.json();
    } catch (error) {
        console.error("Error fetching data:", error);
        return null;
    }
}

async function updateWeatherInfo(city) {
    const weatherData = await getFetchData("weather", city);
    const forecastData = await getFetchData("forecast", city);

    if (!weatherData || !forecastData) {
        
        weatherSection.style.display = "none";
        searchMessageSection.style.display = "none";
        notFoundSection.style.display = "flex";
        return;
    }

    
    notFoundSection.style.display = "none";
    searchMessageSection.style.display = "none";
    weatherSection.style.display = "flex";

  
    countryTxt.textContent = `${weatherData.name}, ${weatherData.sys.country}`;

    const today = new Date();
    const options = { weekday: 'short', day: 'numeric', month: 'short' };
    dateTxt.textContent = today.toLocaleDateString('en-US', options);

    tempTxt.textContent = `${Math.round(weatherData.main.temp)}°C`;
    conditionTxt.textContent = weatherData.weather[0].main;

    humidityTxt.textContent = `${weatherData.main.humidity}%`;
    windTxt.textContent = `${weatherData.wind.speed} m/s`;

   
    forecastContainer.innerHTML = ""; 

  
    const dailyData = forecastData.list.filter(item => item.dt_txt.includes("12:00:00"));

    dailyData.forEach(item => {
        const date = new Date(item.dt_txt);
        const day = date.toLocaleDateString('en-US', { weekday: 'short' });
        const tempMin = Math.round(item.main.temp_min);
        const tempMax = Math.round(item.main.temp_max);
        const condition = item.weather[0].main;

   
        let icon = "cloud";
        if (condition.includes("Rain")) icon = "thunderstorm";
        else if (condition.includes("Clear")) icon = "sunny";
        else if (condition.includes("Cloud")) icon = "cloud";

 
        forecastContainer.innerHTML += `
            <div class="forecast-item">
                <h5 class="forecast-item-date">${day}</h5>
                <span class="material-symbols-outlined">${icon}</span>
                <h5 class="forecast-item-temp">${tempMax}° ${tempMin}°</h5>
            </div>
        `;
    });

    console.log("Current Weather:", weatherData);
    console.log("Forecast:", dailyData);
}
