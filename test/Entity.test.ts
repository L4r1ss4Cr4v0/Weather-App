import Weather from "@/src/domain/entities/Weather";

describe("Entity methods", () => {
  it("Should convert correctly ToCelcium", () => {
    const result = new Weather("Mock", "Mock", 0).toCelciun();

    expect(result).toBe(-273);
  });

  it("Should convert correctly ToFahrenheit", () => {
    const result = new Weather("Mock", "Mock", 0).ToFahrenheit();

    expect(result).toBe(-460);
  });
});
