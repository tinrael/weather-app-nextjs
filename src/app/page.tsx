import NavigationBar from "./components/NavigationBar";
import WeatherForecastView from "./components/WeatherForecastView";
import WeatherIcon from "./components/WeatherIcon";
import WeatherParameters from "./components/WeatherParameters";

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

export default async function Home() {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?lat=57&lon=-2.15&appid=${process.env.API_KEY}&units=metric`
  );
  const weatherForecast: WeatherForecast = await response.json();
  return (
    <div className="flex flex-col gap-4 bg-gray-100 text-gray-900">
      <NavigationBar />
      <div className="flex flex-col gap-4 px-52">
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
