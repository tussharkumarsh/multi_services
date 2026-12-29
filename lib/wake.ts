/** For free upstreams that sleep when idle: keeps asking until one answers or `ms` runs out. Returns null if none did. */
export async function fetchAwake(url: string, ms = 75000): Promise<Response | null> {
  const stop = Date.now() + ms;
  do {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(Math.max(1000, stop - Date.now())) });
      if (res.status < 500) return res;
    } catch {}
    await new Promise((r) => setTimeout(r, 4000));
  } while (Date.now() < stop);
  return null;
}
