'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { PageShell } from '@/components/PageShell';
import { Avatar } from '@/components/Avatar';
import { useApp, BADI_OPTIONS } from '@/lib/store';
import { useBadiData } from '@/hooks/useBadiData';
import { useWeather } from '@/hooks/useWeather';
import { USERS, VISITS_THIS_WEEK } from '@/lib/badi-shared';
import { THEMES } from '@/lib/weather-themes';

export default function ProfilPage() {
  const router = useRouter();
  const { activeUserId, setActiveUser, selectedBadiIds, setSelectedBadiId } = useApp();
  const { badis } = useBadiData();
  const weather = useWeather();
  const theme = THEMES[weather.theme];

  const T  = theme.text;
  const TM = theme.textMuted;
  const TS = theme.textSubtle;

  return (
    <PageShell theme={weather.theme}>
      <div style={{ padding: '52px 24px 32px', display: 'flex', flexDirection: 'column', flex: 1 }}>

          {/* ── Wer schwimmt? ─────────────────────────────────── */}
          <h1 style={{
            fontFamily: 'AgipoMono, monospace',
            fontSize: 32,
            fontWeight: 400,
            color: T,
            margin: '0 0 16px',
            letterSpacing: '-0.03em',
          }}>
            Wer schwimmt?
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
            {USERS.map(user => {
              const isActive = user.id === activeUserId;
              return (
                <button
                  key={user.id}
                  onClick={() => setActiveUser(user.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '12px 15px',
                    borderRadius: 16,
                    background: 'rgba(255,255,255,0.42)',
                    backdropFilter: 'blur(10px)',
                    border: isActive ? `2px solid ${user.color}` : '2px solid rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'border-color 0.2s',
                    width: '100%',
                  }}
                >
                  <Avatar user={user} size={44} active={isActive} />
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-geist-sans), sans-serif',
                      fontSize: 15,
                      fontWeight: 600,
                      color: T,
                      marginBottom: 2,
                    }}>
                      {user.name}
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-geist-sans), sans-serif',
                      fontSize: 12,
                      color: TM,
                    }}>
                      {VISITS_THIS_WEEK[user.id]} Besuche diese Woche
                    </div>
                  </div>
                  {isActive && (
                    <div style={{
                      marginLeft: 'auto',
                      width: 8, height: 8,
                      borderRadius: '50%',
                      background: user.color,
                      flexShrink: 0,
                    }} />
                  )}
                </button>
              );
            })}
          </div>

          {/* ── Deine Badi ──────────────────────────────────────── */}
          <h2 style={{
            fontFamily: 'AgipoMono, monospace',
            fontSize: 22,
            fontWeight: 400,
            color: T,
            margin: '0 0 12px',
            letterSpacing: '-0.02em',
          }}>
            Deine Badi
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {BADI_OPTIONS.map(option => {
              const live = badis.find(b => b.poiid === option.poiid);
              const isSelected = selectedBadiIds[activeUserId] === option.poiid;
              const activeUser = USERS.find(u => u.id === activeUserId)!;

              return (
                <button
                  key={option.poiid}
                  onClick={() => setSelectedBadiId(activeUserId, option.poiid)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '11px 15px',
                    borderRadius: 14,
                    background: 'rgba(255,255,255,0.42)',
                    backdropFilter: 'blur(10px)',
                    border: isSelected
                      ? `2px solid ${activeUser.color}`
                      : '2px solid rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'border-color 0.2s',
                    width: '100%',
                    gap: 12,
                  }}
                >
                  {/* Status dot */}
                  <div style={{
                    width: 8, height: 8,
                    borderRadius: '50%',
                    flexShrink: 0,
                    background: live?.isOpen ? '#22c55e' : 'rgba(0,0,0,0.2)',
                  }} />

                  {/* Name */}
                  <span style={{
                    fontFamily: 'var(--font-geist-sans), sans-serif',
                    fontSize: 14,
                    fontWeight: isSelected ? 500 : 400,
                    color: T,
                    flex: 1,
                  }}>
                    {option.label}
                  </span>

                  {/* Temp + status */}
                  <span style={{
                    fontFamily: 'AgipoMono, monospace',
                    fontSize: 13,
                    color: TM,
                    fontVariantNumeric: 'tabular-nums',
                    marginRight: 4,
                  }}>
                    {live?.tempWater != null ? `${live.tempWater}°` : '…°'}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-geist-sans), sans-serif',
                    fontSize: 11,
                    color: live?.isOpen ? '#22c55e' : TS,
                  }}>
                    {live ? (live.isOpen ? 'offen' : 'zu') : '…'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ── Zurück ──────────────────────────────────────────── */}
          <button
            onClick={() => router.push('/')}
            style={{
              marginTop: 'auto',
              paddingTop: 20,
              background: 'none',
              border: 'none',
              color: TM,
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontSize: 15,
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            ← Zurück
          </button>
        </div>
    </PageShell>
  );
}
