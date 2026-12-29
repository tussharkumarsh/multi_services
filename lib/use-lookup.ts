"use client";
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { UserError } from "./api";

type Result<T> = { key: string; data?: T; error?: string };

/** Runs `load(q)` whenever q changes and drops answers to old questions. `load` must be a stable function. */
export function useLookup<T>(load: (q: string, signal: AbortSignal) => Promise<T>, q: string) {
  const [result, setResult] = useState<Result<T> | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [tick, setTick] = useState(0);
  const key = `${attempt}:${q}`;
  useEffect(() => {
    if (!q) return;
    const ctrl = new AbortController();
    load(q, ctrl.signal).then(
      (data) => !ctrl.signal.aborted && setResult({ key, data }),
      (e) =>
        !ctrl.signal.aborted &&
        // A failed background refresh leaves the last good answer in place.
        setResult((old) => old?.key === key && old.data ? old : { key, error: e instanceof UserError ? e.message : "Jaankari padhne mein dikkat aayi. Dobara koshish kijiye." }),
    );
    return () => ctrl.abort();
  }, [load, q, key, tick]);
  const current = result?.key === key ? result : null;
  return {
    data: q ? current?.data : undefined,
    error: q ? current?.error : undefined,
    loading: Boolean(q) && !current,
    retry: useCallback(() => setAttempt((a) => a + 1), []),
    /** Loads again while the current answer stays on screen. */
    refresh: useCallback(() => setTick((t) => t + 1), []),
  };
}

/** Keeps the search in the address bar, so results can be shared and Back works. */
export function useParam(name: string, fallback = "") {
  const params = useSearchParams();
  const value = params.get(name) ?? fallback;
  const set = (next: string) => {
    const p = new URLSearchParams(window.location.search);
    p.set(name, next);
    window.history.pushState(null, "", `?${p}`);
  };
  return [value, set] as const;
}
