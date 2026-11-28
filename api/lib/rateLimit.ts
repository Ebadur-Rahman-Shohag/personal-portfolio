const WINDOW_MS = 60_000
const MAX_REQUESTS = 10

const hitsByIp = new Map<string, number[]>()

export function rateLimit(ip: string): boolean {
  const now = Date.now()
  const windowStart = now - WINDOW_MS
  const recent = (hitsByIp.get(ip) ?? []).filter((timestamp) => timestamp > windowStart)

  if (recent.length >= MAX_REQUESTS) {
    hitsByIp.set(ip, recent)
    return false
  }

  recent.push(now)
  hitsByIp.set(ip, recent)
  return true
}
