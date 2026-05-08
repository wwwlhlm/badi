'use client';
import React, { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { PageShell } from '@/components/PageShell';
import { SundialDial } from '@/components/SundialDial';
import { Avatar } from '@/components/Avatar';
import { useApp } from '@/lib/store';
import { useNow } from '@/hooks/useNow';
import { useWeather } from '@/hooks/useWeather';
import { useBadiData } from '@/hooks/useBadiData';
import { THEMES } from '@/lib/weather-themes';
import { USERS, userById, fmtHour, hasConflict } from '@/lib/badi-shared';

function getTodayLabel(): string {
  const d = new Date();
  const days = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const months = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  return `Badi · ${days[d.getDay()]} ${d.getDate()}. ${months[d.getMonth()]}`;
}

export default function TodayPage() {
  const router = useRouter();
  const now = useNow();
  const weather = useWeather();
  const { badis } = useBadiData();
  const { activeUserId, slots, selectionStart, selectedBadiIds, setSelectionStart, reserve, checkInNow } = useApp();

  const activeUser = userById(activeUserId);
  const theme = THEMES[weather.theme];
  const selEnd = selectionStart + 2;

  // Get water temp from this user's selected Badi
  const selectedBadi = badis.find(b => b.poiid === selectedBadiIds[activeUserId]);
  const tempWasser = selectedBadi?.tempWater ?? null;

  // Other users' slots (not the active user's)
  const otherSlots = useMemo(
    () => slots.filter(s => s.userId !== activeUserId),
    [slots, activeUserId]
  );

  // Conflict detection
  const conflictSlot = useMemo(
    () => otherSlots.find(s => hasConflict({ start: selectionStart, end: selEnd }, s)),
    [otherSlots, selectionStart, selEnd]
  );

  const handleReserve = () => {
    if (conflictSlot) return;
    reserve();
    router.push('/confirm');
  };

  const handleJetztRein = () => {
    checkInNow(now);
    router.push('/aktiv');
  };

  const T  = theme.text;
  const TM = theme.textMuted;
  const TS = theme.textSubtle;

  return (
    <PageShell theme={weather.theme}>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '52px 24px 0' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <span style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: TS,
              fontFamily: 'var(--font-geist-sans), sans-serif',
            }}>
              {getTodayLabel()}
            </span>
            <button
              onClick={() => router.push('/profil')}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
            >
              <Avatar user={activeUser} size={34} ring />
            </button>
          </div>

          {/* Title — driven by weather */}
          <h1 style={{
            fontFamily: 'AgipoMono, monospace',
            fontSize: 44,
            fontWeight: 400,
            color: T,
            margin: '0 0 4px',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            transition: 'color 0.5s ease',
          }}>
            {weather.loading ? 'Guten Tag.' : theme.title}
          </h1>

          {/* Weather row — real data */}
          <p style={{
            fontFamily: 'var(--font-geist-sans), sans-serif',
            fontSize: 14,
            color: TM,
            margin: '0 0 22px',
            transition: 'color 0.5s ease',
          }}>
            {weather.loading
              ? '…° Luft · …° Wasser'
              : `${weather.tempAir}° Luft · ${tempWasser !== null ? tempWasser + '° Wasser' : '…° Wasser'}`
            }
            {selectedBadi && (
              <span style={{ fontSize: 11, opacity: 0.7, marginLeft: 6 }}>
                ({selectedBadi.isOpen ? 'offen' : 'geschlossen'})
              </span>
            )}
          </p>

          {/* Dial */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
            <SundialDial
              size={300}
              activeUser={activeUser}
              slots={otherSlots}
              selectionStart={selectionStart}
              onSelectionChange={setSelectionStart}
              now={now}
            />
          </div>

          {/* Other people row */}
          {otherSlots.length > 0 && (
            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
              {otherSlots.map(slot => {
                const u = USERS.find(u => u.id === slot.userId)!;
                return (
                  <div key={slot.id} style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.42)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.45)',
                    borderRadius: 14,
                    padding: '8px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}>
                    <div style={{ position: 'relative' }}>
                      <Avatar user={u} size={30} />
                      {slot.checkedIn && (
                        <div style={{
                          position: 'absolute',
                          bottom: -1, right: -1,
                          width: 9, height: 9,
                          borderRadius: '50%',
                          background: u.color,
                          border: '1.5px solid white',
                        }} />
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 500, color: T, fontFamily: 'var(--font-geist-sans), sans-serif' }}>
                        {u.name}
                      </div>
                      <div style={{ fontSize: 11, fontFamily: 'AgipoMono, monospace', color: TM, fontVariantNumeric: 'tabular-nums' }}>
                        {fmtHour(slot.start)}–{fmtHour(slot.end)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Conflict banner */}
          {conflictSlot && (
            <div style={{
              background: 'rgba(220,38,38,0.12)',
              border: '1px solid rgba(220,38,38,0.25)',
              borderRadius: 999,
              padding: '6px 14px',
              marginBottom: 10,
              fontSize: 12,
              color: '#dc2626',
              fontFamily: 'var(--font-geist-sans), sans-serif',
              textAlign: 'center',
            }}>
              Konflikt mit {userById(conflictSlot.userId).name} ({fmtHour(conflictSlot.start)}–{fmtHour(conflictSlot.end)})
            </div>
          )}

          <div style={{ flex: 1 }} />

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
            <button
              onClick={handleReserve}
              disabled={!!conflictSlot}
              style={{
                flex: 2,
                height: 54,
                borderRadius: 999,
                border: 'none',
                background: conflictSlot ? 'rgba(0,0,0,0.18)' : 'rgba(0,0,0,0.72)',
                color: conflictSlot ? TM : '#FFF1D6',
                fontFamily: 'var(--font-geist-sans), sans-serif',
                fontSize: 15,
                fontWeight: 500,
                cursor: conflictSlot ? 'not-allowed' : 'pointer',
              }}
            >
              Reservieren · {fmtHour(selectionStart)}
            </button>
            <button
              onClick={handleJetztRein}
              style={{
                flex: 1,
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
              Jetzt rein
            </button>
          </div>

          {/* Tab nav */}
          <div style={{
            display: 'flex',
            gap: 8,
            background: 'rgba(255,255,255,0.22)',
            borderRadius: 999,
            padding: 4,
            marginBottom: 20,
          }}>
            {[
              { label: 'Heute', href: '/', active: true },
              { label: 'Verlauf', href: '/verlauf', active: false },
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
