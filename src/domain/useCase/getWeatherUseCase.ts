import { weatherRawToWeatherScreenDTO } from "@/src/infra/mappers/weatherMapper";
import { location } from "@/src/infra/types/types";
import WeatherRepoInt from "../interfaces/weatherRepositoryInterface";

export class getWeatherUseCase {
  constructor(private repo: WeatherRepoInt) {}

  async execute(location: location) {
    if (!location) {
      console.error("Localização não fornecida");
      throw new Error("Localização não fornecida");
    }

    const data = await this.repo.getWeather(location);

    return weatherRawToWeatherScreenDTO(data);
  }
}
