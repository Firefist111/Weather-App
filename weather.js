let humidityInfo = document.querySelector('.humidityInfo');
let windInfo = document.querySelector('.windInfo');
let city = document.querySelector('.city');
let temp = document.querySelector('.temp');
let weatherIcon = document.querySelector('#weatherIcon');
let search = document.querySelector('.search');
let enterCity = document.querySelector('#enterCity');

search.addEventListener('click', () => {
    let cityName = enterCity.value.trim();
    if (cityName) {
        getWeather(cityName);
    } else {
        alert("Please enter a city name");
    }
});

async function getWeather(cityname) {
    try {
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=b626d73410cd9d98ef05d7519b253ec6`);
        let data = await response.json();

        if (data.cod !== 200) {
            alert("City not found!");
            return;
        }

       
        let celsius = (data.main.temp - 273.15).toFixed(1);

        temp.innerHTML = `${celsius}°C`;
        windInfo.innerHTML = `${data.wind.speed} Km/Hr`;
        humidityInfo.innerHTML = `${data.main.humidity}%`;
        city.innerHTML = data.name;

       
        let weatherType = data.weather[0].main.toLowerCase();
        switch (weatherType) {
            case 'clouds':
                weatherIcon.src = "/Weather app/images/cloudy.png";
                break;
            case 'clear':
                weatherIcon.src = "/Weather app/images/clear.png";
                break;
            case 'rain':
                weatherIcon.src = "/Weather app/images/rain.png";
                break;
            case 'snow':
                weatherIcon.src = "/Weather app/images/snow.png";
                break;
            default:
                weatherIcon.src = "/Weather app/images/default.png";
        }
    } catch (error) {
        console.error("Error fetching weather:", error);
       
    }
}


