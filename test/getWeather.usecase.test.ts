import Weather from "@/src/domain/entities/Weather";
import { getWeatherUseCase } from "@/src/domain/useCase/getWeatherUseCase";

test("getWeatherUseCase", async () => {
  const repo = {
    getWeather: async () => ({
      weather: new Weather("Belo Horizonte", "MOCK", 0),
      icon: "01d",
    }),
  };
  const useCase = new getWeatherUseCase(repo as any);

  const result = await useCase.execute({ lat: 100, lon: 100 });

  expect(result.tempF).toBe(-460);
  expect(result.icon).toBe("01d");
});
