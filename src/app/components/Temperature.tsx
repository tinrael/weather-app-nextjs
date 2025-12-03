type Props = {
  outdoorTemperature: number;
  apparentTemperature: number;
};

export default function Temperature({
  outdoorTemperature,
  apparentTemperature,
}: Props) {
  return (
    <div className="flex flex-col justify-center text-center">
      <p className="text-5xl">{outdoorTemperature.toFixed()}°C</p>
      <p className="text-sm">
        Feels like {apparentTemperature.toFixed()}
        °C.
      </p>
    </div>
  );
}
