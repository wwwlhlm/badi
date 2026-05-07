'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { SundialBackground } from '@/components/SundialBackground';
import { useApp } from '@/lib/store';
import { userById, fmtHour } from '@/lib/badi-shared';

export default function ConfirmPage() {
  const router = useRouter();
  const { activeUserId, lastConfirmed } = useApp();
  const activeUser = userById(activeUserId);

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
          padding: '40px 24px',
          gap: 16,
        }}>
          {/* Big checkmark */}
          <div style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: activeUser.light,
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
            fontSize: 36,
            fontWeight: 400,
            color: '#3D2817',
            margin: 0,
            letterSpacing: '-0.03em',
            textAlign: 'center',
          }}>
            Bis gleich.
          </h1>

          {lastConfirmed && (
            <p style={{
              fontFamily: 'AgipoMono, monospace',
              fontSize: 18,
              color: 'rgba(61,40,23,0.55)',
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
              background: '#3D2817',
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
      </div>
    </div>
  );
}
