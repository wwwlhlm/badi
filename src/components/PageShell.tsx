'use client';
import React, { ReactNode } from 'react';
import { SundialBackground } from './SundialBackground';
import { WeatherTheme } from '@/lib/weather-themes';

interface PageShellProps {
  theme?: WeatherTheme;
  children: ReactNode;
}

/**
 * Full-viewport wrapper used by every screen.
 * No phone frame — runs directly in the browser on mobile & desktop.
 * Content is capped at 480px (mobile width) for now.
 */
export function PageShell({ theme = 'sunny', children }: PageShellProps) {
  return (
    <div style={{ position: 'relative', minHeight: '100dvh' }}>
      {/* Background covers the full viewport */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <SundialBackground theme={theme} />
      </div>

      {/* Content — mobile width, centered on desktop */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100dvh',
        maxWidth: 480,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {children}
      </div>
    </div>
  );
}
