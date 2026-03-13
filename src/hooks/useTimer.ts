import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/useGameStore';

export function useTimer(enabled: boolean) {
  const tickTimer = useGameStore((s) => s.tickTimer);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (enabled) {
      intervalRef.current = setInterval(() => tickTimer(), 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [enabled, tickTimer]);
}
