'use client';
import React from 'react';
import { User } from '@/lib/badi-shared';

interface AvatarProps {
  user: User;
  size?: number;
  ring?: boolean;
  active?: boolean;
}

export function Avatar({ user, size = 36, ring = false, active = false }: AvatarProps) {
  const fontSize = Math.round(size * 0.38);
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: user.light,
        border: ring ? `2px solid ${user.color}` : active ? `2px solid ${user.color}` : '2px solid transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        transition: 'border-color 0.2s',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize,
          fontWeight: 600,
          color: user.color,
          lineHeight: 1,
        }}
      >
        {user.short}
      </span>
    </div>
  );
}
