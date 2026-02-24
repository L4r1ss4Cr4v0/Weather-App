export default class Weather {
  constructor(
    public name: string,
    public city: string,
    public temperature: number
  ) {}
  toCelciun(): number {
    return Math.round(this.temperature - 273.15);
  }
  ToFahrenheit(): number {
    return Math.round(this.temperature * 1.8 - 459.67);
  }
}
