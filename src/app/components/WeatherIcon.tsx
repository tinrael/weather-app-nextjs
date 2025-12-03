import Image from "next/image";

type Props = {
  icon: string;
  alt: string;
};

export default function WeatherIcon({ icon, alt }: Props) {
  return (
    <div className="w-24 h-24">
      <Image
        width={100}
        height={100}
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={alt}
      />
    </div>
  );
}
