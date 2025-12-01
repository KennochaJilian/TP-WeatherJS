import type { WeatherData } from "./api";

const resultCard = document.getElementById("result") as HTMLElement;
const resultCity = document.getElementById("city-name") as HTMLElement;
const resultTemp = document.getElementById("temp") as HTMLElement;
const resultEmoji = document.getElementById("emoji") as HTMLElement;
const loaderEl = document.getElementById("loader") as HTMLElement;
const historyContainer = document.getElementById("history") as HTMLElement;

const getWeatherEmoji = (weather: string): string => {
  const w = weather.toLowerCase();
  if (w.includes("cloud")) return "☁️";
  if (w.includes("rain")) return "🌧️";
  if (w.includes("storm")) return "⛈️";
  if (w.includes("snow")) return "❄️";
  if (w.includes("clear")) return "☀️";
  if (w.includes("mist") || w.includes("fog")) return "🌫️";
  return "🌥️";
};

const setBackgroundByTemperature = (temp: number): void => {
  if (temp <= 0) {
    resultCard.style.background = "linear-gradient(#9bd, #fff)";
  } else if (temp < 20) {
    resultCard.style.background = "linear-gradient(#bde, #cdf)";
  } else {
    resultCard.style.background = "linear-gradient(#ffcc70, #ff8177)";
  }
};

export const populateResult = (weather: WeatherData): void => {
  resultCity.innerText = weather.city;
  resultTemp.innerText = `${Math.round(weather.temperature)}°C`;
  resultEmoji.innerText = getWeatherEmoji(weather.weather);
  setBackgroundByTemperature(weather.temperature);
  resultCard.classList.remove("hidden");
};

export const showLoader = (show: boolean): void => {
  if (show) {
    loaderEl.classList.remove("hidden");
  } else {
    loaderEl.classList.add("hidden");
  }
};

export const toggleResultCardDarkMode = (): void => {
  resultCard.classList.toggle("result-card-darkmode");
};

export const renderHistoryButtons = (
  history: string[],
  onCityClick: (city: string) => void
): void => {
  historyContainer.innerHTML = "";

  history.forEach((city) => {
    const btn = document.createElement("button");
    btn.textContent = city;
    btn.classList.add("history-btn");
    btn.addEventListener("click", () => onCityClick(city));
    historyContainer.appendChild(btn);
  });
};

export const initEmojiHover = (): void => {
  resultEmoji.addEventListener("mouseenter", () => {
    resultEmoji.classList.add("big");
  });

  resultEmoji.addEventListener("mouseleave", () => {
    resultEmoji.classList.remove("big");
  });
};
