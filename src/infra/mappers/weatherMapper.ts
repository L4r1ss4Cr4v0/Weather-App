import Weather from "@/src/domain/entities/Weather";
import { weatherAPIDTO, weatherScreenDTO } from "../DTOs/weatherDTO";
import { weatherRaw } from "../types/types";

export function weatherAPIDTOtoEntity(dto: weatherAPIDTO): Weather {
  return new Weather(dto.weather[0].main, dto.name, dto.main.temp);
}

export function weatherRawToWeatherScreenDTO(
  ent: weatherRaw
): weatherScreenDTO {
  return {
    city: ent.weather.city,
    weather: ent.weather.name,
    tempC: ent.weather.toCelciun(),
    tempF: ent.weather.ToFahrenheit(),
    icon: ent.icon,
  };
}
