import sunnyIcon from "../assets/icon-sunny.webp";
import rainyIcon from "../assets/icon-rain.webp";
import snowyIcon from "../assets/icon-snow.webp";
import drizzleIcon from "../assets/icon-drizzle.webp";
import stormIcon from "../assets/icon-storm.webp";
import fogIcon from "../assets/icon-fog.webp";
import partlyCloudyIcon from "../assets/icon-partly-cloudy.webp";

function getWeatherIcon(code) {
  if (code === 0) return sunnyIcon;
  if ([1, 2, 3].includes(code)) return partlyCloudyIcon;
  if ([45, 48].includes(code)) return fogIcon;
  if ([51, 53, 55].includes(code)) return drizzleIcon;
  if ([61, 63, 65].includes(code)) return rainyIcon;
  if ([71, 73, 75].includes(code)) return snowyIcon;
  if ([80, 81, 82].includes(code)) return rainyIcon;
  if ([95, 96, 99].includes(code)) return stormIcon;
  return partlyCloudyIcon; // default for other codes
}

export { getWeatherIcon };
