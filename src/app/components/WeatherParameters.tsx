import { IoRainyOutline } from "react-icons/io5";
import WeatherParameter from "./WeatherParameter";
import { ImMeter } from "react-icons/im";
import { FiDroplet } from "react-icons/fi";
import { MdAir } from "react-icons/md";
import { LuEye } from "react-icons/lu";

type Props = {
  precipitation: number;
  pressure: number;
  humidity: number;
  wind: number;
  visibility?: number;
};

export default function WeatherParameters({
  precipitation,
  pressure,
  humidity,
  wind,
  visibility,
}: Props) {
  return (
    <>
      <WeatherParameter
        heading="Precipitation"
        icon={<IoRainyOutline />}
        value={`${(precipitation * 100).toFixed()}%`}
      />
      <WeatherParameter
        heading="Pressure"
        icon={<ImMeter />}
        value={`${pressure} hPa`}
      />
      <WeatherParameter
        heading="Humidity"
        icon={<FiDroplet />}
        value={`${humidity}%`}
      />
      <WeatherParameter
        heading="Wind"
        icon={<MdAir />}
        value={`${wind} meter/sec`}
      />
      <WeatherParameter
        heading="Visibility"
        icon={<LuEye />}
        value={visibility !== undefined ? `${visibility} metres` : "N/A"}
      />
    </>
  );
}
