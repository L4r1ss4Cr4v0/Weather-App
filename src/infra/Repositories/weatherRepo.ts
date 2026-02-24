import WeatherRepoInt from "@/src/domain/interfaces/weatherRepositoryInterface";
import { weatherRaw } from "@/src/domain/types/weatherRawType";
import { fetchWeatherAPI } from "../api/weatherApi";
import { weatherAPIDTOtoEntity } from "../mappers/weatherMapper";
import { location } from "../types/types";

export class weatherRepository implements WeatherRepoInt {
  async getWeather(location: location): Promise<weatherRaw> {
    const data = await fetchWeatherAPI(location);

    if (data.cod !== 200) {
      throw new Error("Weather API failed");
    }

    return {
      weather: weatherAPIDTOtoEntity(data),
      icon: data.weather[0].icon,
    };
  }
}
