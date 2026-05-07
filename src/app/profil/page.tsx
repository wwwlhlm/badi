'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { SundialBackground } from '@/components/SundialBackground';
import { Avatar } from '@/components/Avatar';
import { useApp } from '@/lib/store';
import { USERS, VISITS_THIS_WEEK } from '@/lib/badi-shared';

export default function ProfilPage() {
  const router = useRouter();
  const { activeUserId, setActiveUser } = useApp();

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
        minHeight: 560,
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
          padding: '40px 24px 32px',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
        }}>
          <h1 style={{
            fontFamily: 'AgipoMono, monospace',
            fontSize: 36,
            fontWeight: 400,
            color: '#3D2817',
            margin: '0 0 32px',
            letterSpacing: '-0.03em',
          }}>
            Wer schwimmt?
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
            {USERS.map(user => {
              const isActive = user.id === activeUserId;
              return (
                <button
                  key={user.id}
                  onClick={() => {
                    setActiveUser(user.id);
                    router.push('/');
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '14px 16px',
                    borderRadius: 16,
                    background: 'rgba(255,255,255,0.5)',
                    backdropFilter: 'blur(12px)',
                    border: isActive ? `2px solid ${user.color}` : '2px solid rgba(61,40,23,0.1)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'border-color 0.2s',
                  }}
                >
                  <Avatar user={user} size={48} active={isActive} />
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-geist-sans), sans-serif',
                      fontSize: 16,
                      fontWeight: 600,
                      color: '#3D2817',
                      marginBottom: 2,
                    }}>
                      {user.name}
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-geist-sans), sans-serif',
                      fontSize: 12,
                      color: 'rgba(61,40,23,0.55)',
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
                    }} />
                  )}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => router.push('/')}
            style={{
              marginTop: 24,
              background: 'none',
              border: 'none',
              color: 'rgba(61,40,23,0.55)',
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontSize: 15,
              cursor: 'pointer',
              padding: '8px 0',
            }}
          >
            ← Zurück
          </button>
        </div>
      </div>
    </div>
  );
}
