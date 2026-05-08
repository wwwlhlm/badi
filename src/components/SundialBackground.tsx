'use client';
import React from 'react';
import { WeatherTheme, THEMES } from '@/lib/weather-themes';

interface SundialBackgroundProps {
  theme?: WeatherTheme;
}

export function SundialBackground({ theme = 'sunny' }: SundialBackgroundProps) {
  const cfg = THEMES[theme];
  const [c1, c2, c3] = cfg.blobColors;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {/* Base radial gradient */}
      <div style={{ position: 'absolute', inset: 0, background: cfg.baseGradient }} />

      {/* Blob 1 — lower left */}
      <div
        className="blob-1"
        style={{
          position: 'absolute',
          bottom: '-10%', left: '-15%',
          width: '62%', height: '52%',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${c1} 0%, transparent 68%)`,
          filter: 'blur(44px)',
          opacity: 1,
        }}
      />

      {/* Blob 2 — upper right */}
      <div
        className="blob-2"
        style={{
          position: 'absolute',
          top: '-5%', right: '-10%',
          width: '56%', height: '48%',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${c2} 0%, transparent 68%)`,
          filter: 'blur(50px)',
          opacity: 1,
        }}
      />

      {/* Blob 3 — center */}
      <div
        className="blob-3"
        style={{
          position: 'absolute',
          top: '28%', left: '18%',
          width: '52%', height: '42%',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${c3} 0%, transparent 68%)`,
          filter: 'blur(40px)',
          opacity: 1,
        }}
      />
    </div>
  );
}
