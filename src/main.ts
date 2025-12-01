import { getWeatherByCity, getWeatherByCoords, type WeatherData } from "./utils/api.js";
import {
  populateResult,
  showLoader,
  toggleResultCardDarkMode,
  renderHistoryButtons,
  initEmojiHover
} from "./utils/dom.js";
import { loadHistoryFromStorage, saveHistoryToStorage } from "./utils/storage.js";

const cityInput = document.getElementById("city-input") as HTMLInputElement;
const searchBtn = document.getElementById("search-btn") as HTMLButtonElement;
const geoBtn = document.getElementById("geo-btn") as HTMLButtonElement;
const resultCard = document.getElementById("result") as HTMLElement;

let searchHistory: string[] = loadHistoryFromStorage();

const addToHistory = (city: string): void => {
  if (!city) return;

  const alreadyIn = searchHistory.some(
    (existing) => existing.toLowerCase() === city.toLowerCase()
  );
  if (alreadyIn) return;

  searchHistory.unshift(city);

  if (searchHistory.length > 8) {
    searchHistory = searchHistory.slice(0, 8);
  }

  saveHistoryToStorage(searchHistory);
  renderHistoryButtons(searchHistory, handleHistoryClick);
};

const handleHistoryClick = (city: string): void => {
  cityInput.value = city;
  void searchByCityName();
};

const searchByCityName = async (): Promise<void> => {
  const searchCity = cityInput?.value?.trim();
  if (!searchCity) {
    console.error("Aucune ville recherchée");
    return;
  }

  showLoader(true);
  try {
    const weather: WeatherData = await getWeatherByCity(searchCity);
    populateResult(weather);
    addToHistory(weather.city);
  } catch (err) {
    console.error("Erreur lors de la recherche :", err);
    alert("Erreur réseau ou ville introuvable.");
  } finally {
    showLoader(false);
  }
};

const searchByGeolocation = async (): Promise<void> => {
  if (!navigator.geolocation) {
    alert("La géolocalisation n'est pas supportée par ce navigateur.");
    return;
  }

  showLoader(true);

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;

      try {
        const weather: WeatherData = await getWeatherByCoords(latitude, longitude);
        populateResult(weather);
        addToHistory(weather.city);
      } catch (err) {
        console.error("Erreur météo géoloc :", err);
        alert("Impossible de récupérer la météo pour votre position.");
      } finally {
        showLoader(false);
      }
    },
    (error) => {
      console.error("Erreur géolocalisation :", error);
      alert(
        "Impossible d'accéder à votre position (permission refusée ou indisponible)."
      );
      showLoader(false);
    }
  );
};

const initEvents = (): void => {
  searchBtn.addEventListener("click", () => {
    void searchByCityName();
  });

  document.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.code === "Enter") {
      void searchByCityName();
    }
  });

  resultCard.addEventListener("click", () => {
    toggleResultCardDarkMode();
  });

  geoBtn.addEventListener("click", () => {
    void searchByGeolocation();
  });

  initEmojiHover();
  renderHistoryButtons(searchHistory, handleHistoryClick);
};

initEvents();
