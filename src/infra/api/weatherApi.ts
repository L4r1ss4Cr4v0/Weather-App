import axios from "axios";
import Constants from "expo-constants";
import { weatherAPIDTO } from "../DTOs/weatherDTO";
import { location } from "../types/types";

const apiKey = Constants.expoConfig?.extra?.apiKey;

export async function fetchWeatherAPI(
  location: location
): Promise<weatherAPIDTO> {
  const res = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&appid=${apiKey}`
  );
  return res.data;
}
