export interface WeatherData {
  city: string;
  temperature: number;
  weather: string;
}

const API_KEY = "f1c121af4385503efcdcac72ef9891f0";

export const getWeatherByCity = async (city: string): Promise<WeatherData> => {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${API_KEY}&lang=fr&units=metric`;

  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("La ville recherchée n'existe pas");
    }
    throw new Error("Erreur lors de la récupération de la météo.");
  }

  const res = await response.json();

  return {
    city: res.name,
    temperature: res.main.temp,
    weather: res.weather[0].main
  };
};

export const getWeatherByCoords = async (
  lat: number,
  lon: number
): Promise<WeatherData> => {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&lang=fr&units=metric`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Erreur lors de la récupération de la météo via géolocalisation.");
  }

  const res = await response.json();

  return {
    city: res.name,
    temperature: res.main.temp,
    weather: res.weather[0].main
  };
};
