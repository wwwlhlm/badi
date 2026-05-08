'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PageShell } from '@/components/PageShell';
import { useApp } from '@/lib/store';
import { useWeather } from '@/hooks/useWeather';
import { THEMES } from '@/lib/weather-themes';
import { userById, fmtHour } from '@/lib/badi-shared';

function useCountdown(endHour: number): string {
  const [remaining, setRemaining] = useState('');

  useEffect(() => {
    const compute = () => {
      const now = new Date();
      const currentDecimal = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
      const diffH = Math.max(0, endHour - currentDecimal);
      const totalSec = Math.round(diffH * 3600);
      const h = Math.floor(totalSec / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      setRemaining(`${h}:${String(m).padStart(2, '0')}`);
    };
    compute();
    const id = setInterval(compute, 10_000);
    return () => clearInterval(id);
  }, [endHour]);

  return remaining;
}

export default function AktivPage() {
  const router = useRouter();
  const { activeUserId, slots, checkOut } = useApp();
  const activeUser = userById(activeUserId);
  const weather = useWeather();
  const theme = THEMES[weather.theme];
  const T  = theme.text;
  const TM = theme.textMuted;

  const mySlot = slots.find(s => s.userId === activeUserId && s.checkedIn);
  const endHour = mySlot?.end ?? 12;
  const countdown = useCountdown(endHour);

  const handleCheckOut = () => {
    checkOut();
    router.push('/');
  };

  return (
    <PageShell theme={weather.theme}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        padding: '52px 24px 40px',
        gap: 8,
      }}>
        {/* Small caps label */}
        <span style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: TM,
          marginBottom: 8,
        }}>
          {activeUser.name} · im Pool
        </span>

        {/* Huge countdown */}
        <div style={{
          fontFamily: 'AgipoMono, monospace',
          fontSize: 'clamp(72px, 22vw, 120px)',
          fontWeight: 400,
          color: activeUser.color,
          letterSpacing: '-0.04em',
          lineHeight: 1,
          fontVariantNumeric: 'tabular-nums',
          textAlign: 'center',
        }}>
          {countdown || '—'}
        </div>

        {/* Release time */}
        <p style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize: 13,
          color: TM,
          margin: '8px 0 0',
        }}>
          Abo wieder frei {fmtHour(endHour)}
        </p>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Check-out button */}
        <button
          onClick={handleCheckOut}
          style={{
            width: '100%',
            height: 54,
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.5)',
            background: 'rgba(255,255,255,0.32)',
            backdropFilter: 'blur(12px)',
            color: T,
            fontFamily: 'var(--font-geist-sans), sans-serif',
            fontSize: 15,
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          Check-out
        </button>
      </div>
    </PageShell>
  );
}
