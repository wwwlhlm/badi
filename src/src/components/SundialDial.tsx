'use client';
import React, { useRef, useCallback } from 'react';
import {
  Slot,
  User,
  USERS,
  DAY_START, DAY_END, SLOT_HOURS,
  sunHourToAngleDeg, sunAngleToHour, polar, arcPath,
  fmtHour, snapHour, sundialTheme,
} from '@/lib/badi-shared';

interface SundialDialProps {
  size?: number;
  activeUser: User;
  slots: Slot[];
  selectionStart: number;
  onSelectionChange: (start: number) => void;
  now: number;
}

const HOUR_LABELS = [8, 10, 12, 14, 16, 18, 20, 22];

export function SundialDial({
  size = 300,
  activeUser,
  slots,
  selectionStart,
  onSelectionChange,
  now,
}: SundialDialProps) {
  const cx = size / 2;
  const cy = size / 2;
  const r  = size * 0.38;     // track radius
  const strokeTrack = size * 0.045;
  const strokeOther = size * 0.045;
  const strokeSel   = size * 0.055;

  const svgRef = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);

  // Convert pointer position → decimal hour
  const pointerToHour = useCallback(
    (e: PointerEvent | React.PointerEvent): number => {
      const svg = svgRef.current;
      if (!svg) return selectionStart;
      const rect = svg.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      // scale to SVG coords
      const sx = (px / rect.width)  * size;
      const sy = (py / rect.height) * size;
      const dx = sx - cx;
      const dy = sy - cy;
      const mathDeg = Math.atan2(dy, dx) * (180 / Math.PI);
      return sunAngleToHour(mathDeg);
    },
    [cx, cy, size, selectionStart]
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      dragging.current = true;
      const h = snapHour(pointerToHour(e));
      onSelectionChange(h);
    },
    [pointerToHour, onSelectionChange]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging.current) return;
      const h = snapHour(pointerToHour(e));
      onSelectionChange(h);
    },
    [pointerToHour, onSelectionChange]
  );

  const onPointerUp = useCallback(() => {
    dragging.current = false;
  }, []);

  // ── Derived values ──────────────────────────────────────────────
  const selEnd   = selectionStart + SLOT_HOURS;
  const selAStart = sunHourToAngleDeg(selectionStart);
  const selAEnd   = sunHourToAngleDeg(selEnd);

  const trackStart = sunHourToAngleDeg(DAY_START);
  const trackEnd   = sunHourToAngleDeg(DAY_END);

  const nowAngle = sunHourToAngleDeg(Math.min(Math.max(now, DAY_START), DAY_END));
  const nowPos   = polar(cx, cy, r, nowAngle);

  const handlePos = polar(cx, cy, r, selAStart);
  const handleR   = size * 0.042;

  // ── Hour ticks ─────────────────────────────────────────────────
  const ticks: React.ReactNode[] = [];
  for (let h = DAY_START; h <= DAY_END; h += 1) {
    const isMajor = h % 2 === 0;
    const aStart  = sunHourToAngleDeg(h);
    const rInner  = r - (isMajor ? size * 0.052 : size * 0.032);
    const rOuter  = r + (isMajor ? size * 0.032 : size * 0.022);
    const p1 = polar(cx, cy, rInner, aStart);
    const p2 = polar(cx, cy, rOuter, aStart);
    ticks.push(
      <line
        key={h}
        x1={p1.x} y1={p1.y}
        x2={p2.x} y2={p2.y}
        stroke={sundialTheme.tickColor}
        strokeWidth={isMajor ? 1.5 : 1}
        strokeLinecap="round"
      />
    );
  }

  // ── Hour labels ─────────────────────────────────────────────────
  const labelFontSize = size * 0.07;
  const labelR = r + size * 0.115;
  const labels: React.ReactNode[] = HOUR_LABELS.map(h => {
    const a = sunHourToAngleDeg(h);
    const p = polar(cx, cy, labelR, a);
    return (
      <text
        key={h}
        x={p.x} y={p.y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={labelFontSize}
        fontFamily="AgipoMono, monospace"
        fill={sundialTheme.tickColor}
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {h}
      </text>
    );
  });

  // ── Inner gradient id ────────────────────────────────────────────
  const gradId = 'sundial-fill';

  // ── Center text ──────────────────────────────────────────────────
  const foSize = r * 1.1;
  const foX    = cx - foSize / 2;
  const foY    = cy - foSize / 2;

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="no-select"
      style={{ cursor: 'grab', overflow: 'visible' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <defs>
        {/* Warm radial fill inside the dial */}
        <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#FFF6E0" />
          <stop offset="100%" stopColor="#FFD8A0" />
        </radialGradient>
        {/* Clip circle for the fill */}
        <clipPath id="dial-clip">
          <circle cx={cx} cy={cy} r={r + strokeTrack / 2} />
        </clipPath>
      </defs>

      {/* 1 — Radial gradient fill */}
      <circle
        cx={cx} cy={cy} r={r}
        fill={`url(#${gradId})`}
        stroke="none"
      />

      {/* 2 — Track arc */}
      <path
        d={arcPath(cx, cy, r, trackStart, trackEnd)}
        fill="none"
        stroke={sundialTheme.trackColor}
        strokeWidth={strokeTrack}
        strokeLinecap="round"
      />

      {/* 3 — Other users' slot arcs */}
      {slots.map(slot => {
        const sa = sunHourToAngleDeg(slot.start);
        const ea = sunHourToAngleDeg(slot.end);
        return (
          <path
            key={slot.id}
            d={arcPath(cx, cy, r, sa, ea)}
            fill="none"
            stroke={
              USERS.find(u => u.id === slot.userId)?.color ?? activeUser.color
            }
            strokeWidth={strokeOther}
            strokeLinecap="round"
            opacity={slot.checkedIn ? 1.0 : 0.45}
          />
        );
      })}

      {/* 4 — Active user selection arc */}
      <path
        d={arcPath(cx, cy, r, selAStart, selAEnd)}
        fill="none"
        stroke={activeUser.color}
        strokeWidth={strokeSel}
        strokeLinecap="round"
        opacity={0.92}
      />

      {/* 5 — Hour ticks */}
      {ticks}

      {/* 6 — Hour labels */}
      {labels}

      {/* 7 — Now indicator dot */}
      <circle
        cx={nowPos.x} cy={nowPos.y}
        r={size * 0.022}
        fill={sundialTheme.nowColor}
      />

      {/* 8 — Drag handle at selection start */}
      <circle
        cx={handlePos.x} cy={handlePos.y}
        r={handleR}
        fill="white"
        stroke={activeUser.color}
        strokeWidth={2}
        style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.18))' }}
      />

      {/* 9 — Center content via foreignObject */}
      <foreignObject x={foX} y={foY} width={foSize} height={foSize}>
        <div
          // @ts-expect-error: xmlns needed for foreignObject
          xmlns="http://www.w3.org/1999/xhtml"
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              fontSize: size * 0.055,
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontWeight: 500,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: sundialTheme.textSubtle,
            }}
          >
            Mein Slot
          </span>
          <span
            style={{
              fontSize: size * 0.13,
              fontFamily: 'AgipoMono, monospace',
              fontVariantNumeric: 'tabular-nums',
              color: activeUser.color,
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            {fmtHour(selectionStart)}
          </span>
          <span
            style={{
              fontSize: size * 0.05,
              fontFamily: 'var(--font-geist-sans), sans-serif',
              color: sundialTheme.textMuted,
            }}
          >
            2 Stunden bis {fmtHour(selEnd)}
          </span>
        </div>
      </foreignObject>
    </svg>
  );
}
