"use client";

import axios from "axios";
import NavigationBar from "./components/NavigationBar";
import WeatherForecastView from "./components/WeatherForecastView";
import WeatherIcon from "./components/WeatherIcon";
import WeatherParameters from "./components/WeatherParameters";
import { useLocation } from "./providers/LocationProvider";
import { useEffect, useState } from "react";
import { IoHeartOutline, IoHeartSharp } from "react-icons/io5";
import axiosInstance from "./http";

export type WeatherForecastEntry = {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    sea_level: number;
    grnd_level: number;
    humidity: number;
    temp_kf: number;
  };
  weather: {
    id: number;
    main: string;
    description: string;
    icon: string;
  }[];
  clouds: {
    all: number;
  };
  wind: {
    speed: number;
    deg: number;
    gust: number;
  };
  visibility?: number;
  pop: number;
  rain?: {
    "3h": number;
  };
  snow?: {
    "3h": number;
  };
  sys: {
    pod: string;
  };
  dt_txt: string;
};

export type WeatherForecast = {
  cod: string;
  message: number;
  cnt: number;
  list: WeatherForecastEntry[];
  city: {
    id: number;
    name: string;
    coord: {
      lat: number;
      lon: number;
    };
    country: string;
    population: number;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
};

export default function Home() {
  const { location } = useLocation();

  const [weatherForecast, setWeatherForecast] =
    useState<WeatherForecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavourite, setIsFavourite] = useState(false);
  const [favLoading, setFavLoading] = useState(false);

  useEffect(() => {
    async function loadFavoriteStatus() {
      try {
        const response = await axiosInstance.get("/users/me");
        const favourites: string[] = response.data.favouriteCities ?? [];
        setIsFavourite(favourites.includes(location));
      } catch {
        setIsFavourite(false);
      }
    }

    loadFavoriteStatus();
  }, [location]);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BASE_URL}/weather/forecast?q=${location}`,
        );
        setWeatherForecast(response.data);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [location]);

  const toggleFavourite = async () => {
    try {
      setFavLoading(true);
      if (isFavourite) {
        await axiosInstance.delete("/users/me/favourites", {
          data: { city: location },
        });
        setIsFavourite(false);
      } else {
        await axiosInstance.post("/users/me/favourites", { city: location });
        setIsFavourite(true);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setFavLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!weatherForecast) return <div>No data</div>;

  return (
    <div className="min-h-screen flex flex-col gap-4 bg-gray-100 text-gray-900">
      <NavigationBar />
      <div className="flex flex-col gap-4 px-52">
        <div className="flex gap-2 items-center">
          <button
            onClick={toggleFavourite}
            disabled={favLoading}
            className="disabled:opacity-50"
            title={isFavourite ? "Remove from favourites" : "Add to favourites"}
          >
            {isFavourite ? (
              <IoHeartSharp className="text-2xl text-red-500" />
            ) : (
              <IoHeartOutline className="text-2xl" />
            )}
          </button>
          <h1 className="text-2xl">{location}</h1>
        </div>
        <WeatherForecastView weatherForecast={weatherForecast} />
        <div className="flex gap-4">
          <div className="flex flex-col items-center p-4 rounded-xl shadow-sm bg-white">
            <p className="capitalize text-center">
              {weatherForecast.list[0].weather[0].description}
            </p>
            <WeatherIcon
              icon={weatherForecast.list[0].weather[0].icon}
              alt={weatherForecast.list[0].weather[0].description}
            />
          </div>
          <div className="flex justify-between w-full p-4 rounded-xl shadow-sm bg-yellow-300/80">
            <WeatherParameters
              precipitation={weatherForecast.list[0].pop}
              pressure={weatherForecast.list[0].main.pressure}
              humidity={weatherForecast.list[0].main.humidity}
              wind={weatherForecast.list[0].wind.speed}
              visibility={weatherForecast.list[0].visibility}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
