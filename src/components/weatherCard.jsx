import { getWeatherIcon } from "./weathericons";



export default function WeatherCard({ city, tempMin, tempMax, code }) {
  const icon = getWeatherIcon(code);

  return (
    <div className="p-4 rounded-xl shadow-md bg-white flex flex-col items-center">
      <h2 className="text-lg font-bold">{city}</h2>
      <div className="text-4xl">{icon}</div>
      <p>Mín: {tempMin}°C | Máx: {tempMax}°C</p>
    </div>
  );
}
