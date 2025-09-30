const apikey = "4b6b248aa25fcced45ddf9f6ef94deda";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weathericon = document.querySelector(".weather-icon");
const weatherSection = document.querySelector(".weather");
const errorSection = document.querySelector(".error");
const loadingScreen = document.querySelector(".loading-screen");


function handleInitialLoad() {
    
    window.addEventListener('load', () => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
    });
}


handleInitialLoad();


function showLoadingState() {
    weatherSection.style.display = "none";
    errorSection.style.display = "none";
    loadingScreen.style.opacity = '1';
    loadingScreen.style.visibility = 'visible';
}

function hideLoadingState() {
    loadingScreen.style.opacity = '0';
    loadingScreen.style.visibility = 'hidden';
}

async function checkWeather(city) {
  
  showLoadingState();

  const response = await fetch(apiurl + city + `&appid=${apikey}`);

  if (response.status === 404) {
    
    hideLoadingState();
    errorSection.style.display = "block";
    weatherSection.style.display = "none";

  } else {
    var data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
      Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML =
      data.main.humidity + "%";
    document.querySelector(".wind").innerHTML =
      data.wind.speed + " km/hr";

    if (data.weather[0].main === "Clouds") {
      weathericon.src = "images/clouds.png";
    } else if (data.weather[0].main === "Clear") {
      weathericon.src = "images/clear.png";
    } else if (data.weather[0].main === "Rain") {
      weathericon.src = "images/rain.png";
    } else if (data.weather[0].main === "Drizzle") {
      weathericon.src = "images/drizzle.png";
    } else if (data.weather[0].main === "Mist") {
      weathericon.src = "images/mist.png";
    }

    
    hideLoadingState();
    weatherSection.style.display = "block";
    errorSection.style.display = "none";
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});


searchBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});