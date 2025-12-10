"use client";

import dayjs from "dayjs";
import { useMemo, useState } from "react";
import { WeatherForecast, WeatherForecastEntry } from "../page";
import WeatherTab from "./WeatherTab";
import WeatherIcon from "./WeatherIcon";

type Props = {
  weatherForecast: WeatherForecast;
};

export default function WeatherForecastView({ weatherForecast }: Props) {
  const dailyWeatherForecast = useMemo(() => {
    const dailyWeatherForecast: Record<string, WeatherForecastEntry[]> = {};
    for (const weatherForecastEntry of weatherForecast.list) {
      const date = new Date(weatherForecastEntry.dt * 1000);
      date.setUTCHours(0, 0, 0, 0);
      const ISOString = date.toISOString();
      if (dailyWeatherForecast[ISOString] === undefined) {
        dailyWeatherForecast[ISOString] = [];
      }
      dailyWeatherForecast[ISOString].push(weatherForecastEntry);
    }
    return dailyWeatherForecast;
  }, [weatherForecast.list]);

  const weatherForecastEntries = useMemo(() => {
    const today = new Date();
    const weatherForecastEntries: WeatherForecastEntry[] = [];
    let isFirstEntry = true;
    for (const weatherForecastEntry of weatherForecast.list) {
      const date = new Date(weatherForecastEntry.dt * 1000);
      if (
        date.getUTCFullYear() === today.getUTCFullYear() &&
        date.getUTCMonth() === today.getUTCMonth() &&
        date.getUTCDate() === today.getUTCDate()
      ) {
        if (isFirstEntry) {
          weatherForecastEntries.push(weatherForecastEntry);
          isFirstEntry = false;
        }
        continue;
      }
      if (date.getUTCHours() === 12) {
        weatherForecastEntries.push(weatherForecastEntry);
      }
    }
    return weatherForecastEntries;
  }, [weatherForecast.list]);

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  const [date, setDate] = useState(today.toISOString());

  return (
    <>
      <div className="flex gap-4">
        {weatherForecastEntries.map((weatherForecastEntry, index) => {
          const date = new Date(weatherForecastEntry.dt * 1000);
          date.setUTCHours(0, 0, 0, 0);
          return (
            <WeatherTab
              key={index}
              dt={weatherForecastEntry.dt}
              temperature={weatherForecastEntry.main.temp}
              icon={weatherForecastEntry.weather[0].icon}
              alt={weatherForecastEntry.weather[0].description}
              onClick={() => setDate(date.toISOString())}
            />
          );
        })}
      </div>
      <div className="p-4 shadow-sm bg-white">
        <div className="flex gap-4">
          {dailyWeatherForecast[date].map((weatherForecastEntry, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-sm font-semibold"
            >
              <p>{dayjs.unix(weatherForecastEntry.dt).format("HH:mm")}</p>
              <WeatherIcon
                icon={weatherForecastEntry.weather[0].icon}
                alt={weatherForecastEntry.weather[0].description}
              />
              <p>{weatherForecastEntry.main.temp.toFixed()}°C</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
