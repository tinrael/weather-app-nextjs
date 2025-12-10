import dayjs from "dayjs";
import WeatherIcon from "./WeatherIcon";

type Props = {
  dt: number;
  temperature: number;
  icon: string;
  alt: string;
  onClick: () => void;
};

export default function WeatherTab({
  dt,
  temperature,
  icon,
  alt,
  onClick,
}: Props) {
  return (
    <button className="flex shadow-sm bg-white" onClick={onClick}>
      <div className="flex flex-col justify-between p-3">
        <p className="font-semibold">{dayjs.unix(dt).format("ddd, D MMM")}</p>
        <p className="text-4xl text-center">{temperature.toFixed()}°C</p>
      </div>
      <WeatherIcon icon={icon} alt={alt} />
    </button>
  );
}
