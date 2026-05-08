export type WeatherTheme = 'sunny' | 'partly' | 'cloudy' | 'rainy' | 'storm' | 'hot';

export interface ThemeConfig {
  title: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  blobColors: [string, string, string];
  baseGradient: string;
}

export const THEMES: Record<WeatherTheme, ThemeConfig> = {
  sunny: {
    title: 'Sonniger Tag.',
    text: '#3D2817',
    textMuted: 'rgba(61,40,23,0.58)',
    textSubtle: 'rgba(61,40,23,0.38)',
    blobColors: [
      'rgba(255,115,30,0.72)',
      'rgba(255,160,55,0.55)',
      'rgba(255,215,130,0.5)',
    ],
    baseGradient:
      'radial-gradient(ellipse 130% 75% at 50% 115%, #FF9A56 0%, #FFC07A 38%, #FFE5B0 68%, #FFF1D6 100%)',
  },
  partly: {
    title: 'Wechselhafter Tag.',
    text: '#3A2810',
    textMuted: 'rgba(58,40,16,0.58)',
    textSubtle: 'rgba(58,40,16,0.38)',
    blobColors: [
      'rgba(190,130,60,0.55)',
      'rgba(210,170,100,0.42)',
      'rgba(230,195,140,0.4)',
    ],
    baseGradient:
      'radial-gradient(ellipse 130% 75% at 50% 115%, #C89050 0%, #DEB070 38%, #EDD0A0 68%, #F8ECD8 100%)',
  },
  cloudy: {
    title: 'Bewölkter Tag.',
    text: '#28221C',
    textMuted: 'rgba(40,34,28,0.58)',
    textSubtle: 'rgba(40,34,28,0.38)',
    blobColors: [
      'rgba(115,108,100,0.45)',
      'rgba(140,134,126,0.35)',
      'rgba(170,165,158,0.32)',
    ],
    baseGradient:
      'radial-gradient(ellipse 130% 75% at 50% 115%, #848078 0%, #A8A49F 38%, #CEC9C5 68%, #ECEAE7 100%)',
  },
  rainy: {
    title: 'Regnerischer Tag.',
    text: '#182838',
    textMuted: 'rgba(24,40,56,0.6)',
    textSubtle: 'rgba(24,40,56,0.38)',
    blobColors: [
      'rgba(50,80,120,0.55)',
      'rgba(70,105,148,0.4)',
      'rgba(95,130,168,0.35)',
    ],
    baseGradient:
      'radial-gradient(ellipse 130% 75% at 50% 115%, #3E6080 0%, #6A90B0 38%, #98B8D0 68%, #CAE0EE 100%)',
  },
  storm: {
    title: 'Stürmischer Tag.',
    text: '#1A1828',
    textMuted: 'rgba(26,24,40,0.6)',
    textSubtle: 'rgba(26,24,40,0.38)',
    blobColors: [
      'rgba(38,34,58,0.65)',
      'rgba(55,50,80,0.5)',
      'rgba(75,70,100,0.42)',
    ],
    baseGradient:
      'radial-gradient(ellipse 130% 75% at 50% 115%, #2E2A48 0%, #4C4870 38%, #7A7898 68%, #B4B2C8 100%)',
  },
  hot: {
    title: 'Heisser Tag.',
    text: '#3D1208',
    textMuted: 'rgba(61,18,8,0.58)',
    textSubtle: 'rgba(61,18,8,0.38)',
    blobColors: [
      'rgba(218,48,10,0.72)',
      'rgba(240,80,20,0.55)',
      'rgba(255,130,50,0.45)',
    ],
    baseGradient:
      'radial-gradient(ellipse 130% 75% at 50% 115%, #D83818 0%, #F06028 38%, #FFA060 68%, #FFD0A8 100%)',
  },
};

// ─── WMO weather code → theme ──────────────────────────────────────
// https://open-meteo.com/en/docs#weathervariables
export function wmoToTheme(code: number, tempC: number): WeatherTheme {
  if (code === 0 && tempC >= 28) return 'hot';
  if (code <= 1)  return 'sunny';
  if (code <= 3)  return 'partly';
  if (code <= 48) return 'cloudy'; // fog
  if (code <= 67) return 'rainy';  // drizzle + rain
  if (code <= 77) return 'cloudy'; // snow → show as cloudy in Swiss context
  if (code <= 82) return 'rainy';  // rain showers
  if (code <= 86) return 'cloudy'; // snow showers
  return 'storm';                  // 95, 96, 99 thunderstorm
}
