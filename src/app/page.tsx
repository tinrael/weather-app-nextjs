import NavigationBar from "./components/NavigationBar";
import Temperature from "./components/Temperature";
import WeatherIcon from "./components/WeatherIcon";
import WeatherParameters from "./components/WeatherParameters";

type WeatherForecastEntry = {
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

type WeatherForecast = {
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
  const today = new Date();
  const dailyWeatherForecast: Record<number, WeatherForecastEntry> = {};
  for (const weatherForecastEntry of weatherForecast.list) {
    const date = new Date(weatherForecastEntry.dt * 1000);
    if (
      date.getUTCFullYear() === today.getUTCFullYear() &&
      date.getUTCMonth() === today.getUTCMonth() &&
      date.getUTCDate() === today.getUTCDate()
    ) {
      continue;
    }
    if (date.getUTCHours() === 12) {
      dailyWeatherForecast[date.getTime()] = weatherForecastEntry;
    }
  }
  return (
    <div className="flex flex-col gap-4 bg-gray-100 text-gray-900">
      <NavigationBar />
      <div className="flex flex-col gap-4 px-52">
        <h2 className="text-2xl">
          {weatherForecast.city.name}, {weatherForecast.city.country}
        </h2>
        <div className="flex p-4 gap-4 rounded-xl shadow-sm bg-white">
          <Temperature
            outdoorTemperature={weatherForecast.list[0].main.temp}
            apparentTemperature={weatherForecast.list[0].main.feels_like}
          />
          <div className="flex overflow-x-auto">
            {weatherForecast.list.map((weatherForecastEntry, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-sm font-semibold"
              >
                <p>
                  {new Intl.DateTimeFormat("en-GB", {
                    hour: "2-digit",
                    minute: "2-digit",
                  }).format(new Date(weatherForecastEntry.dt * 1000))}
                </p>
                <WeatherIcon
                  icon={weatherForecastEntry.weather[0].icon}
                  alt={weatherForecastEntry.weather[0].description}
                />
                <p>{weatherForecastEntry.main.temp.toFixed()}°C</p>
              </div>
            ))}
          </div>
        </div>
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
        {Object.values(dailyWeatherForecast).map(
          (weatherForecastEntry, index) => (
            <div key={index}>
              <p>
                {new Intl.DateTimeFormat("en-GB", { weekday: "long" }).format(
                  new Date(weatherForecastEntry.dt * 1000)
                )}
              </p>
              <div className="flex p-4 gap-4 rounded-xl shadow-sm bg-white">
                <div className="flex flex-col items-center">
                  <p className="capitalize text-center">
                    {weatherForecastEntry.weather[0].description}
                  </p>
                  <WeatherIcon
                    icon={weatherForecastEntry.weather[0].icon}
                    alt={weatherForecastEntry.weather[0].description}
                  />
                </div>
                <Temperature
                  outdoorTemperature={weatherForecastEntry.main.temp}
                  apparentTemperature={weatherForecastEntry.main.feels_like}
                />
                <div className="flex justify-between w-full">
                  <WeatherParameters
                    precipitation={weatherForecastEntry.pop}
                    pressure={weatherForecastEntry.main.pressure}
                    humidity={weatherForecastEntry.main.humidity}
                    wind={weatherForecastEntry.wind.speed}
                    visibility={weatherForecastEntry.visibility}
                  />
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
