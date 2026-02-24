import { getWeatherUseCase } from "../domain/useCase/getWeatherUseCase";
import { weatherRepository } from "../infra/Repositories/weatherRepo";

export default function weatherUseCaseFactory() {
  return new getWeatherUseCase(new weatherRepository());
}
