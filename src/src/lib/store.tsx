'use client';
import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import {
  Slot, UserId, TODAY_SLOTS_INIT, SLOT_HOURS, snapHour,
} from '@/lib/badi-shared';

// The three Badis available in the app
export const BADI_OPTIONS = [
  { poiid: 'seb6945', label: 'Seebad Utoquai' },
  { poiid: 'fb002',   label: 'Letzigraben' },
  { poiid: 'flb6940', label: 'Unterer Letten' },
] as const;

interface AppState {
  activeUserId: UserId;
  slots: Slot[];
  selectionStart: number;
  // Each user picks their own preferred Badi
  selectedBadiIds: Record<UserId, string>;
  lastConfirmed: { start: number; end: number } | null;
  setActiveUser: (id: UserId) => void;
  setSelectionStart: (h: number) => void;
  setSelectedBadiId: (userId: UserId, poiid: string) => void;
  reserve: () => void;
  checkInNow: (now: number) => void;
  checkOut: () => void;
}

const AppContext = createContext<AppState | null>(null);

// Default Badi per user — just a starter, they can change it
const DEFAULT_BADI_IDS: Record<UserId, string> = {
  nat:   'seb6945',  // Utoquai
  sarah: 'fb002',    // Letzigraben
  bill:  'flb6940',  // Unterer Letten
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [activeUserId, setActiveUserId] = useState<UserId>('bill');
  const [slots, setSlots] = useState<Slot[]>(TODAY_SLOTS_INIT);
  const [selectionStart, setSelectionStart] = useState<number>(10);
  const [lastConfirmed, setLastConfirmed] = useState<{ start: number; end: number } | null>(null);
  const [selectedBadiIds, setSelectedBadiIds] = useState<Record<UserId, string>>(DEFAULT_BADI_IDS);

  const setActiveUser = useCallback((id: UserId) => {
    setActiveUserId(id);
  }, []);

  const setSelectedBadiId = useCallback((userId: UserId, poiid: string) => {
    setSelectedBadiIds(prev => ({ ...prev, [userId]: poiid }));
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
      activeUserId, slots, selectionStart, lastConfirmed, selectedBadiIds,
      setActiveUser, setSelectionStart, setSelectedBadiId, reserve, checkInNow, checkOut,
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
