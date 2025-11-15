import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function randomUUIDFallback() {
  // RFC4122 v4-ish fallback when crypto.randomUUID is unavailable (older browsers).
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const rand = (Math.random() * 16) | 0
    const value = char === 'x' ? rand : (rand & 0x3) | 0x8
    return value.toString(16)
  })
}

export function safeRandomUUID() {
  if (typeof globalThis !== 'undefined') {
    const maybeCrypto = (globalThis as typeof globalThis & { crypto?: Crypto }).crypto
    if (typeof maybeCrypto?.randomUUID === 'function') {
      try {
        return maybeCrypto.randomUUID()
      } catch {
        // Fall through to the deterministic fallback below.
      }
    }
  }
  return randomUUIDFallback()
}
