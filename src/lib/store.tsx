'use client';
import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import {
  Slot, UserId, TODAY_SLOTS_INIT, SLOT_HOURS, snapHour,
} from '@/lib/badi-shared';

interface AppState {
  activeUserId: UserId;
  slots: Slot[];
  selectionStart: number;
  lastConfirmed: { start: number; end: number } | null;
  setActiveUser: (id: UserId) => void;
  setSelectionStart: (h: number) => void;
  reserve: () => void;
  checkInNow: (now: number) => void;
  checkOut: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [activeUserId, setActiveUserId] = useState<UserId>('bill');
  const [slots, setSlots] = useState<Slot[]>(TODAY_SLOTS_INIT);
  const [selectionStart, setSelectionStart] = useState<number>(10);
  const [lastConfirmed, setLastConfirmed] = useState<{ start: number; end: number } | null>(null);

  const setActiveUser = useCallback((id: UserId) => {
    setActiveUserId(id);
  }, []);

  const reserve = useCallback(() => {
    const end = selectionStart + SLOT_HOURS;
    const newSlot: Slot = {
      id: `slot-${Date.now()}`,
      userId: activeUserId,
      start: selectionStart,
      end,
      checkedIn: false,
    };
    // Remove existing slot for this user if any
    setSlots(prev => [...prev.filter(s => s.userId !== activeUserId), newSlot]);
    setLastConfirmed({ start: selectionStart, end });
  }, [activeUserId, selectionStart]);

  const checkInNow = useCallback((now: number) => {
    const start = snapHour(now);
    const end   = start + SLOT_HOURS;
    const newSlot: Slot = {
      id: `slot-${Date.now()}`,
      userId: activeUserId,
      start,
      end,
      checkedIn: true,
      checkedInAt: now,
    };
    setSlots(prev => [...prev.filter(s => s.userId !== activeUserId), newSlot]);
    setLastConfirmed({ start, end });
  }, [activeUserId]);

  const checkOut = useCallback(() => {
    setSlots(prev => prev.filter(s => s.userId !== activeUserId));
  }, [activeUserId]);

  return (
    <AppContext.Provider value={{
      activeUserId, slots, selectionStart, lastConfirmed,
      setActiveUser, setSelectionStart, reserve, checkInNow, checkOut,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
