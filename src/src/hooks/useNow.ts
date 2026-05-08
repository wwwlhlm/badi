'use client';
import { useState, useEffect } from 'react';
import { DAY_START, DAY_END } from '@/lib/badi-shared';

function getDecimalHour(): number {
  const d = new Date();
  return d.getHours() + d.getMinutes() / 60;
}

export function useNow(): number {
  const [t, setT] = useState<number>(getDecimalHour);

  useEffect(() => {
    const id = setInterval(() => setT(getDecimalHour()), 30_000);
    return () => clearInterval(id);
  }, []);

  // Clamp to day window for demo so dot is always visible
  if (t < DAY_START || t > DAY_END) return 13.5;
  return t;
}
