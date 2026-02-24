import { weatherRepository } from "@/src/infra/Repositories/weatherRepo";
import axios from "axios";

jest.mock("axios");

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("Weather Repository", () => {
  it("Should map API response to entity", async () => {
    mockedAxios.get.mockResolvedValue({
      data: {
        name: "BH",
        cod: 200,
        main: { temp: 451 },
        weather: [{ main: "Rain", icon: "01d" }],
      },
    });

    const repo = new weatherRepository();

    const result = await repo.getWeather({ lat: 10, lon: 20 });

    expect(result.weather.temperature).toBe(451);
    expect(result.weather.name).toBe("Rain");
    expect(result.weather.city).toBe("BH");
    expect(result.icon).toBe("01d");
  });

  it("Should throw an error when API returns 500", async () => {
    mockedAxios.get.mockResolvedValue({
      data: {
        name: "BH",
        cod: 500,
        main: { temp: 25 },
        weather: [{ main: "Rain", icon: "01d" }],
      },
    });

    const repo = new weatherRepository();

    await expect(repo.getWeather({ lat: 10, lon: 20 })).rejects.toThrow(
      "Weather API failed"
    );
  });
});
