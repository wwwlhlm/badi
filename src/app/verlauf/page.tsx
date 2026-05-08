'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { PageShell } from '@/components/PageShell';
import { Avatar } from '@/components/Avatar';
import { useWeather } from '@/hooks/useWeather';
import { THEMES } from '@/lib/weather-themes';
import { HISTORY, USERS, fmtHour } from '@/lib/badi-shared';

export default function VerlaufPage() {
  const router = useRouter();
  const weather = useWeather();
  const theme = THEMES[weather.theme];
  const T  = theme.text;
  const TM = theme.textMuted;

  return (
    <PageShell theme={weather.theme}>
      <div style={{ padding: '52px 24px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h1 style={{
          fontFamily: 'AgipoMono, monospace',
          fontSize: 36,
          fontWeight: 400,
          color: T,
          margin: '0 0 24px',
          letterSpacing: '-0.03em',
        }}>
          Verlauf
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
          {HISTORY.map((entry, i) => {
            const user = USERS.find(u => u.id === entry.userId)!;
            return (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 14px',
                borderRadius: 14,
                background: 'rgba(255,255,255,0.42)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.45)',
              }}>
                <Avatar user={user} size={36} />
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: T,
                    fontFamily: 'var(--font-geist-sans), sans-serif',
                  }}>
                    {user.name} · {entry.date}
                  </div>
                  <div style={{
                    fontSize: 11,
                    color: TM,
                    fontFamily: 'var(--font-geist-sans), sans-serif',
                  }}>
                    {entry.temp}° Wasser
                  </div>
                </div>
                <span style={{
                  fontFamily: 'AgipoMono, monospace',
                  fontSize: 12,
                  color: TM,
                  fontVariantNumeric: 'tabular-nums',
                }}>
                  {fmtHour(entry.start)}–{fmtHour(entry.end)}
                </span>
              </div>
            );
          })}
        </div>

        {/* Tab nav */}
        <div style={{
          display: 'flex',
          gap: 8,
          background: 'rgba(255,255,255,0.22)',
          borderRadius: 999,
          padding: 4,
          marginTop: 20,
          marginBottom: 20,
        }}>
          {[
            { label: 'Heute', href: '/', active: false },
            { label: 'Verlauf', href: '/verlauf', active: true },
          ].map(tab => (
            <button
              key={tab.href}
              onClick={() => router.push(tab.href)}
              style={{
                flex: 1,
                height: 38,
                borderRadius: 999,
                border: 'none',
                background: tab.active ? 'rgba(255,255,255,0.58)' : 'transparent',
                color: tab.active ? T : TM,
                fontFamily: 'var(--font-geist-sans), sans-serif',
                fontSize: 14,
                fontWeight: tab.active ? 500 : 400,
                cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
