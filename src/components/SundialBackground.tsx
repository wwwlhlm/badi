'use client';
import React from 'react';

export function SundialBackground() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        borderRadius: 'inherit',
        zIndex: 0,
      }}
    >
      {/* Base radial gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 120% 70% at 50% 110%, #FF9A56 0%, #FFC07A 40%, #FFE5B0 70%, #FFF1D6 100%)',
        }}
      />

      {/* Blob 1 — lower left warm */}
      <div
        className="blob-1"
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-15%',
          width: '60%',
          height: '50%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, #FF8C42 0%, transparent 70%)',
          filter: 'blur(48px)',
          opacity: 0.5,
        }}
      />

      {/* Blob 2 — upper right peach */}
      <div
        className="blob-2"
        style={{
          position: 'absolute',
          top: '-5%',
          right: '-10%',
          width: '55%',
          height: '45%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, #FFB347 0%, transparent 70%)',
          filter: 'blur(52px)',
          opacity: 0.4,
        }}
      />

      {/* Blob 3 — center cream */}
      <div
        className="blob-3"
        style={{
          position: 'absolute',
          top: '30%',
          left: '20%',
          width: '50%',
          height: '40%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, #FFE0A0 0%, transparent 70%)',
          filter: 'blur(40px)',
          opacity: 0.5,
        }}
      />
    </div>
  );
}
