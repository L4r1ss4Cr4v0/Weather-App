import Weather from "@/src/domain/entities/Weather";
import { weatherAPIDTO } from "../DTOs/weatherDTO";

export type weatherRaw = {
  weather: Weather;
  icon: weatherAPIDTO["weather"][0]["icon"];
};

export type location = {
  lat: number;
  lon: number;
};
