'use client';
import { useState, useEffect } from 'react';
import { WeatherTheme, wmoToTheme } from '@/lib/weather-themes';

export interface WeatherState {
  theme: WeatherTheme;
  tempAir: number;
  loading: boolean;
  error: boolean;
}

// Zürich Hauptbahnhof
const LAT = 47.3769;
const LON = 8.5417;
const URL =
  `https://api.open-meteo.com/v1/forecast` +
  `?latitude=${LAT}&longitude=${LON}` +
  `&current=weathercode,temperature_2m` +
  `&timezone=Europe%2FZurich`;

const FALLBACK: WeatherState = {
  theme: 'sunny',
  tempAir: 22,
  loading: false,
  error: true,
};

export function useWeather(): WeatherState {
  const [state, setState] = useState<WeatherState>({
    theme: 'sunny',
    tempAir: 22,
    loading: true,
    error: false,
  });

  useEffect(() => {
    let cancelled = false;
    fetch(URL)
      .then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then((json: { current: { weathercode: number; temperature_2m: number } }) => {
        if (cancelled) return;
        const code = json.current.weathercode;
        const temp = Math.round(json.current.temperature_2m);
        setState({ theme: wmoToTheme(code, temp), tempAir: temp, loading: false, error: false });
      })
      .catch(() => {
        if (!cancelled) setState(FALLBACK);
      });
    return () => { cancelled = true; };
  }, []);

  return state;
}
