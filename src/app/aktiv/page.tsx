'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SundialBackground } from '@/components/SundialBackground';
import { useApp } from '@/lib/store';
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

  const mySlot = slots.find(s => s.userId === activeUserId && s.checkedIn);
  const endHour = mySlot?.end ?? 12;
  const countdown = useCountdown(endHour);

  const handleCheckOut = () => {
    checkOut();
    router.push('/');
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
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 402,
        height: 520,
        borderRadius: 40,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 32px 80px rgba(61,40,23,0.25)',
      }}>
        <SundialBackground />
        <div style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
          padding: '40px 24px 32px',
          gap: 8,
        }}>
          {/* Small caps label */}
          <span style={{
            fontFamily: 'var(--font-geist-sans), sans-serif',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(61,40,23,0.5)',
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
            color: 'rgba(61,40,23,0.5)',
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
              background: 'rgba(255,255,255,0.35)',
              backdropFilter: 'blur(12px)',
              color: '#3D2817',
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontSize: 15,
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            Check-out
          </button>
        </div>
      </div>
    </div>
  );
}
