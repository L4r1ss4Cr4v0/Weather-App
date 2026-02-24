import Weather from "@/src/domain/entities/Weather";
import { weatherAPIDTO } from "@/src/infra/DTOs/weatherDTO";
import {
  weatherAPIDTOtoEntity,
  weatherRawToWeatherScreenDTO,
} from "@/src/infra/mappers/weatherMapper";

describe("Mapper", () => {
  it("Should convert APIDTO to Entity correctly", () => {
    const dto: weatherAPIDTO = {
      name: "BH",
      cod: 200,
      weather: [{ main: "Sunny", icon: "MOCK" }],
      main: { temp: 100 },
    };

    const entity = weatherAPIDTOtoEntity(dto);

    expect(entity.temperature).toBe(100);
    expect(entity.city).toBe("BH");
  });

  it("Should convert a Entity Raw to ScreenDTO correctly", () => {
    const raw = {
      weather: new Weather("Rain", "Belo Horizonte", 0),
      icon: "iconMock",
    };

    const dto = weatherRawToWeatherScreenDTO(raw);

    expect(dto.city).toBe("Belo Horizonte");
    expect(dto.weather).toBe("Rain");
    expect(dto.tempF).toBe(-460);
    expect(dto.icon).toBe("iconMock");
  });
});
