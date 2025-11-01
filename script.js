const apiKey = "f1c121af4385503efcdcac72ef9891f0";
document.addEventListener("DOMContentLoaded", () => {
let resultCardDarkMode = false;
// Récupérer tous les éléments à écouter
const resultCard = document.getElementById("result");
const searchBtn = document.getElementById
("search-btn"); 
// Récupérer tous les éléments météo 
const resultCity = document.getElementById("city-name");
const resultTemp = document.getElementById
("temp"); 
const resultEmoji = document.getElementById("emoji")

// Faire le call API pour récupérer la météo
const getWeatherByCity = async (searchCity) => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${apiKey}&lang=fr&units=metric`;
    const response = await fetch(url);
    if(!response.ok && response.status === 404){
        alert("La ville recherchée n'existe pas");
        return;
    }
    const res = await response.json();

    return {
        temperature : res.main.temp,
        weather : res.weather[0].main,
        city: res.name,
    }
}

// Permet de faire la correspondance entre le nom du temps et un emoji
const getWeatherEmoji = (weather) => {
weather = weather.toLowerCase();
if (weather.includes('cloud')) return '☁️';
if (weather.includes('rain')) return '🌧️';
if (weather.includes('storm')) return '⛈️';
if (weather.includes('snow')) return '❄️';
if (weather.includes('clear')) return '☀️';
if (weather.includes('mist') || weather.includes('fog')) return '🌫️';
return '🌥️';
}

const populateResult = (weather) => {
    resultCity.innerText = weather.city;
    resultTemp.innerText = `${weather.temperature}°C`;
    resultEmoji.innerText = getWeatherEmoji(weather.weather);  
}

// Lancer une recherche
const search = async () => {
    // Récupérer la valeur de la ville recherchée
    const cityInput = document.getElementById("city-input");
    const searchCity = cityInput?.value;
    if(!searchCity && searchCity === "")
    {
        console.error("Aucune ville recherchée");
        return;
    }
    // Lancer la recherche    
    const weather = await getWeatherByCity(searchCity);
    if(weather){
        populateResult(weather)
        //Afficher les resultats 
        resultCard.classList.remove("hidden");
    }
   
}
// Gestion du darkMode pour la carte de recherche
const toggleResultCardDarkMode = () => {
    if(!resultCardDarkMode){
        resultCard.classList.add("result-card-darkmode");
        resultCardDarkMode = true;
        return;
    }
    resultCard.classList.remove("result-card-darkmode");
    resultCardDarkMode = false;
}
// Ecouter le click sur le bouton de recherche pour lancer une recherche.
searchBtn.addEventListener("click", async () => await search());
// Ecouter l'evenement "Appuyer sur le bonton Entrée pour lancer une recherche"
document.addEventListener("keydown", (event) => {
    if(event.code === "Enter")
    {
        search();
    }
})
// Ecouter le click sur la card pour passer en darkMode
resultCard.addEventListener("click", () => toggleResultCardDarkMode())
});