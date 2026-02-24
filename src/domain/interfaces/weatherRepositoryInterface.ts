import { location } from "@/src/infra/types/types";
import { weatherRaw } from "../types/weatherRawType";

export default interface WeatherRepoInt {
  getWeather(location: location): Promise<weatherRaw>;
}
