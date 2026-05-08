'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { PageShell } from '@/components/PageShell';
import { useApp } from '@/lib/store';
import { useWeather } from '@/hooks/useWeather';
import { THEMES } from '@/lib/weather-themes';
import { userById, fmtHour } from '@/lib/badi-shared';

export default function ConfirmPage() {
  const router = useRouter();
  const { activeUserId, lastConfirmed } = useApp();
  const activeUser = userById(activeUserId);
  const weather = useWeather();
  const theme = THEMES[weather.theme];
  const T  = theme.text;
  const TM = theme.textMuted;

  return (
    <PageShell theme={weather.theme}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        padding: '52px 24px 40px',
        gap: 16,
      }}>
        {/* Big checkmark */}
        <div style={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.45)',
          backdropFilter: 'blur(10px)',
          border: `2px solid ${activeUser.color}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{
            fontSize: 40,
            color: activeUser.color,
            lineHeight: 1,
          }}>✓</span>
        </div>

        <h1 style={{
          fontFamily: 'AgipoMono, monospace',
          fontSize: 44,
          fontWeight: 400,
          color: T,
          margin: 0,
          letterSpacing: '-0.03em',
          textAlign: 'center',
        }}>
          Bis gleich.
        </h1>

        {lastConfirmed && (
          <p style={{
            fontFamily: 'AgipoMono, monospace',
            fontSize: 20,
            color: TM,
            margin: 0,
            fontVariantNumeric: 'tabular-nums',
          }}>
            {fmtHour(lastConfirmed.start)} – {fmtHour(lastConfirmed.end)}
          </p>
        )}

        <button
          onClick={() => router.push('/')}
          style={{
            marginTop: 16,
            padding: '0 32px',
            height: 54,
            borderRadius: 999,
            border: 'none',
            background: 'rgba(0,0,0,0.72)',
            color: '#FFF1D6',
            fontFamily: 'var(--font-geist-sans), sans-serif',
            fontSize: 15,
            fontWeight: 500,
            cursor: 'pointer',
            letterSpacing: '0.01em',
          }}
        >
          Übersicht
        </button>
      </div>
    </PageShell>
  );
}
