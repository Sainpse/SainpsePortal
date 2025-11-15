import { randomUUIDFallback } from "@/lib/utils"

type CryptoWithPolyfill = Crypto & {
  randomUUID?: () => string
}

declare global {
  interface Window {
    crypto?: CryptoWithPolyfill
  }
}

const globalWithCrypto = globalThis as typeof globalThis & {
  crypto?: CryptoWithPolyfill
}

const ensureCrypto = () => {
  if (!globalWithCrypto.crypto) {
    globalWithCrypto.crypto = {} as CryptoWithPolyfill
  }
  return globalWithCrypto.crypto
}

const cryptoRef = ensureCrypto()

if (typeof cryptoRef.randomUUID !== "function") {
  const polyfill = () => randomUUIDFallback()
  cryptoRef.randomUUID = polyfill
}
