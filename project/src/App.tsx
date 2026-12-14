import { useState } from "react";
import { CloudRain, Snowflake, Sun, Wind, type LucideIcon } from "lucide-react";
import KineticScene from "@/components/KineticScene";
import { WEATHER_MODES, type WeatherMode } from "@/components/weather";

type WeatherOption = {
  mode: WeatherMode;
  label: string;
  Icon: LucideIcon;
};

const WEATHER_OPTIONS: WeatherOption[] = [
  { mode: "sun", label: "Sun", Icon: Sun },
  { mode: "rain", label: "Rain", Icon: CloudRain },
  { mode: "wind", label: "Wind", Icon: Wind },
  { mode: "snow", label: "Snow", Icon: Snowflake },
];

function App() {
  const [weather, setWeather] = useState<WeatherMode>(WEATHER_MODES[0]);

  return (
    <main
      className="app-shell fixed inset-0 w-screen overflow-hidden bg-[#05070b]"
      aria-label="3D kinetic typography with interactive weather"
    >
      <KineticScene weather={weather} />
      <h1 className="sr-only">Kirya top</h1>

      <nav className="weather-dock" aria-label="Weather mode">
        <span className="weather-dock__label">Atmosphere</span>
        <div className="weather-dock__options">
          {WEATHER_OPTIONS.map(({ mode, label, Icon }) => (
            <button
              key={mode}
              type="button"
              className={`weather-dock__button weather-dock__button--${mode}`}
              data-active={weather === mode}
              aria-pressed={weather === mode}
              onClick={() => setWeather(mode)}
            >
              <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </main>
  );
}

export default App;
