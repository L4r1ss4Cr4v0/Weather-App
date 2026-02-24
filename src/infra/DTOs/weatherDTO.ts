export interface weatherAPIDTO {
  name: string;
  cod: number;
  weather: [{ main: string; icon: string }];
  main: { temp: number };
}

export interface weatherScreenDTO {
  city: string;
  weather: string;
  tempC: number;
  tempF: number;
  icon: string;
}
