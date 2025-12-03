type Props = {
  heading: string;
  icon: React.ReactNode;
  value: string;
};

export default function WeatherParameter({ heading, icon, value }: Props) {
  return (
    <div className="flex flex-col justify-between items-center text-sm font-semibold">
      <h3>{heading}</h3>
      <div className="text-3xl">{icon}</div>
      <p>{value}</p>
    </div>
  );
}
