'use client';
import React, { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { SundialBackground } from '@/components/SundialBackground';
import { SundialDial } from '@/components/SundialDial';
import { Avatar } from '@/components/Avatar';
import { useApp } from '@/lib/store';
import { useNow } from '@/hooks/useNow';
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
  const { activeUserId, slots, selectionStart, setSelectionStart, reserve, checkInNow } = useApp();
  const activeUser = userById(activeUserId);

  const selEnd = selectionStart + 2;

  // Other users' slots (not the active user's)
  const otherSlots = useMemo(
    () => slots.filter(s => s.userId !== activeUserId),
    [slots, activeUserId]
  );

  // All slots for display in the dial
  const allSlots = useMemo(
    () => slots.filter(s => s.userId !== activeUserId),
    [slots, activeUserId]
  );

  // Conflict detection
  const conflictSlot = useMemo(
    () => otherSlots.find(s => hasConflict({ start: selectionStart, end: selEnd }, s)),
    [otherSlots, selectionStart, selEnd]
  );

  // Active check-in for this user
  const myActiveSlot = useMemo(
    () => slots.find(s => s.userId === activeUserId && s.checkedIn),
    [slots, activeUserId]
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

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#FFE8C8',
      padding: '16px',
    }}>
      {/* Phone frame */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 402,
        minHeight: 700,
        borderRadius: 40,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 32px 80px rgba(61,40,23,0.25)',
      }}>
        <SundialBackground />

        {/* Content */}
        <div style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          padding: '20px 20px 0',
        }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <span style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'rgba(61,40,23,0.5)',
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

          {/* Title */}
          <h1 style={{
            fontFamily: 'AgipoMono, monospace',
            fontSize: 44,
            fontWeight: 400,
            color: '#3D2817',
            margin: '0 0 4px',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}>
            Sonniger Tag.
          </h1>

          {/* Weather */}
          <p style={{
            fontFamily: 'var(--font-geist-sans), sans-serif',
            fontSize: 14,
            color: 'rgba(61,40,23,0.55)',
            margin: '0 0 24px',
          }}>
            26° Luft · 23° Wasser
          </p>

          {/* Dial */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
            <SundialDial
              size={300}
              activeUser={activeUser}
              slots={allSlots}
              selectionStart={selectionStart}
              onSelectionChange={setSelectionStart}
              now={now}
            />
          </div>

          {/* Other people row */}
          {otherSlots.length > 0 && (
            <div style={{
              display: 'flex',
              gap: 8,
              marginBottom: 12,
            }}>
              {otherSlots.map(slot => {
                const u = USERS.find(u => u.id === slot.userId)!;
                return (
                  <div key={slot.id} style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.5)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(61,40,23,0.1)',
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
                      <div style={{
                        fontSize: 12,
                        fontWeight: 500,
                        color: '#3D2817',
                        fontFamily: 'var(--font-geist-sans), sans-serif',
                      }}>{u.name}</div>
                      <div style={{
                        fontSize: 11,
                        fontFamily: 'AgipoMono, monospace',
                        color: 'rgba(61,40,23,0.55)',
                        fontVariantNumeric: 'tabular-nums',
                      }}>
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

          {/* Spacer */}
          <div style={{ flex: 1 }} />

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
            <button
              onClick={handleReserve}
              disabled={!!conflictSlot}
              style={{
                flex: 2,
                height: 54,
                borderRadius: 999,
                border: 'none',
                background: conflictSlot ? 'rgba(61,40,23,0.2)' : '#3D2817',
                color: '#FFF1D6',
                fontFamily: 'var(--font-geist-sans), sans-serif',
                fontSize: 15,
                fontWeight: 500,
                cursor: conflictSlot ? 'not-allowed' : 'pointer',
                letterSpacing: '0.01em',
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
                background: 'rgba(255,255,255,0.35)',
                backdropFilter: 'blur(12px)',
                color: '#3D2817',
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
            background: 'rgba(255,255,255,0.3)',
            backdropFilter: 'blur(10px)',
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
                  background: tab.active ? 'rgba(255,255,255,0.6)' : 'transparent',
                  color: tab.active ? '#3D2817' : 'rgba(61,40,23,0.55)',
                  fontFamily: 'var(--font-geist-sans), sans-serif',
                  fontSize: 14,
                  fontWeight: tab.active ? 500 : 400,
                  cursor: 'pointer',
                  backdropFilter: tab.active ? 'blur(8px)' : 'none',
                  boxShadow: tab.active ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
