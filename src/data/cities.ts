import { CityData } from "@/types/solar";

export const CITIES_DATABASE: Record<string, CityData> = {
  Lahore: {
    name: "Lahore",
    province: "Punjab",
    lat: 31.5204,
    ghi: 5.3,
    monthly: [3.8, 4.6, 5.7, 6.5, 7.1, 6.8, 5.8, 5.5, 5.6, 5.1, 4.3, 3.6],
    peakSunH: 5.3,
    tempFactor: 0.92,
  },
  Karachi: {
    name: "Karachi",
    province: "Sindh",
    lat: 24.8607,
    ghi: 5.8,
    monthly: [4.5, 5.2, 6.1, 6.8, 7.0, 6.3, 5.2, 5.1, 5.6, 5.8, 5.0, 4.4],
    peakSunH: 5.8,
    tempFactor: 0.94,
  },
  Islamabad: {
    name: "Islamabad",
    province: "Federal",
    lat: 33.6844,
    ghi: 5.2,
    monthly: [3.5, 4.3, 5.4, 6.3, 7.2, 7.1, 5.9, 5.4, 5.5, 5.0, 4.1, 3.3],
    peakSunH: 5.2,
    tempFactor: 0.91,
  },
  Peshawar: {
    name: "Peshawar",
    province: "KPK",
    lat: 34.0151,
    ghi: 5.1,
    monthly: [3.3, 4.1, 5.2, 6.1, 7.0, 7.2, 6.1, 5.6, 5.4, 4.8, 3.9, 3.1],
    peakSunH: 5.1,
    tempFactor: 0.91,
  },
  Quetta: {
    name: "Quetta",
    province: "Balochistan",
    lat: 30.1798,
    ghi: 6.2,
    monthly: [4.2, 5.0, 6.2, 7.1, 7.9, 8.2, 7.5, 7.1, 6.8, 6.0, 4.9, 4.0],
    peakSunH: 6.2,
    tempFactor: 0.95,
  },
};