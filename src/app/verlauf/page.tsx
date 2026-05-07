'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { SundialBackground } from '@/components/SundialBackground';
import { Avatar } from '@/components/Avatar';
import { HISTORY, USERS, fmtHour } from '@/lib/badi-shared';

export default function VerlaufPage() {
  const router = useRouter();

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
          padding: '40px 24px 24px',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
        }}>
          <h1 style={{
            fontFamily: 'AgipoMono, monospace',
            fontSize: 36,
            fontWeight: 400,
            color: '#3D2817',
            margin: '0 0 24px',
            letterSpacing: '-0.03em',
          }}>
            Verlauf
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {HISTORY.map((entry, i) => {
              const user = USERS.find(u => u.id === entry.userId)!;
              return (
                <div key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 14,
                  background: 'rgba(255,255,255,0.45)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(61,40,23,0.08)',
                }}>
                  <Avatar user={user} size={36} />
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: '#3D2817',
                      fontFamily: 'var(--font-geist-sans), sans-serif',
                    }}>
                      {user.name} · {entry.date}
                    </div>
                    <div style={{
                      fontSize: 11,
                      color: 'rgba(61,40,23,0.5)',
                      fontFamily: 'var(--font-geist-sans), sans-serif',
                    }}>
                      {entry.temp}° Wasser
                    </div>
                  </div>
                  <span style={{
                    fontFamily: 'AgipoMono, monospace',
                    fontSize: 12,
                    color: 'rgba(61,40,23,0.55)',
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
            background: 'rgba(255,255,255,0.3)',
            backdropFilter: 'blur(10px)',
            borderRadius: 999,
            padding: 4,
            marginTop: 24,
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
