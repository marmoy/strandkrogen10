// Live weather at the house from Open-Meteo (free, no key, CC BY 4.0), fetched in the browser.
// Used by the "Ideas for today" page (Ideas.astro) and the home page season card.
// Cached in sessionStorage for 30 minutes.

export type Mood = 'rain' | 'rainSoon' | 'cold' | 'mild' | 'nice';
export type Sky = 'clear' | 'partly' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'thunder';
export interface Weather { temp: number; wind: number; code: number; sky: Sky; mood: Mood }

const URL_ =
  'https://api.open-meteo.com/v1/forecast?latitude=55.564&longitude=10.451' +
  '&current=temperature_2m,weather_code,wind_speed_10m&hourly=precipitation_probability' +
  '&forecast_hours=6&wind_speed_unit=ms&timezone=Europe%2FCopenhagen';
const KEY = 'weather-v1';

/** WMO weather code → a handful of sky types. */
export function skyOf(code: number): Sky {
  if (code <= 1) return 'clear';
  if (code === 2) return 'partly';
  if (code === 3) return 'cloudy';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 51 && code <= 57) return 'drizzle';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if (code >= 95) return 'thunder';
  return 'rain'; // 61–67 rain, 80–82 showers
}

export async function getWeather(): Promise<Weather | null> {
  try {
    const hit = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (hit && Date.now() - hit.at < 30 * 60e3) return hit.w;
  } catch {}
  try {
    const ctrl = new AbortController();
    setTimeout(() => ctrl.abort(), 6000);
    const d = await (await fetch(URL_, { signal: ctrl.signal })).json();
    const code: number = d.current.weather_code;
    const temp = Math.round(d.current.temperature_2m);
    const wind = Math.round(d.current.wind_speed_10m);
    const sky = skyOf(code);
    const wetNow = ['drizzle', 'rain', 'snow', 'thunder'].includes(sky);
    const rainSoon = Math.max(...(d.hourly.precipitation_probability as number[]).filter((n) => n != null)) >= 60;
    const mood: Mood = wetNow ? 'rain' : rainSoon ? 'rainSoon' : temp < 8 ? 'cold' : temp >= 16 && sky !== 'fog' && sky !== 'cloudy' ? 'nice' : 'mild';
    const w: Weather = { temp, wind, code, sky, mood };
    try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), w })); } catch {}
    return w;
  } catch {
    return null;
  }
}

/** Which kinds of idea to show first. */
export const order: Record<Mood, string[]> = {
  rain: ['house', 'indoor', 'outdoor'],
  rainSoon: ['outdoor', 'house', 'indoor'],
  cold: ['house', 'outdoor', 'indoor'],
  mild: ['outdoor', 'house', 'indoor'],
  nice: ['outdoor', 'house', 'indoor'],
};
