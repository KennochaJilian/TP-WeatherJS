document.addEventListener("DOMContentLoaded", () => {
let resultCardDarkMode = false;
// Récupérer tous les éléments à écouter
const resultCard = document.getElementById("result");
const searchBtn = document.getElementById("search-btn"); 

// Lancer une recherche
const search = () => {
    // Récupérer la valeur de la ville recherchée
    const cityInput = document.getElementById("city-input");
    const searchCity = cityInput?.value;
    if(!searchCity && searchCity === "")
    {
        console.error("Aucune ville recherchée");
        return;
    }
    // Lancer la recherche    
    console.log("Recherche lancée", searchCity)
    resultCard.classList.remove("hidden")
    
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
searchBtn.addEventListener("click", () => search());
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