// Fixed-window rate limit. Each server instance keeps its own counts, so this
// stops casual spam. Pair it with a Vercel Firewall rule for a shared limit.
export function makeLimiter(max: number, windowMs: number, maxClients = 5000) {
  const clients = new Map<string, { used: number; resets: number }>();

  /** Returns 0 when allowed, or the seconds to wait. */
  return function take(client: string, cost = 1, now = Date.now()) {
    let entry = clients.get(client);
    if (!entry || entry.resets <= now) {
      clients.delete(client);
      if (clients.size >= maxClients) {
        for (const [key, value] of clients)
          if (value.resets <= now) clients.delete(key);
        // Still full of active clients: drop the oldest to bound memory.
        if (clients.size >= maxClients)
          clients.delete(clients.keys().next().value!);
      }
      entry = { used: 0, resets: now + windowMs };
      clients.set(client, entry);
    }
    entry.used += cost;
    return entry.used > max ? Math.ceil((entry.resets - now) / 1000) : 0;
  };
}

/** Vercel sets these headers itself, so callers can't spoof them there. */
export function clientAddress(headers: Headers) {
  return (
    headers.get("x-real-ip") ||
    headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown"
  );
}
