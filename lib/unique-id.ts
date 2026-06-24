import { createHmac } from "crypto";
import { requireEnv } from "@/lib/env";

const UNIQUE_ID_WINDOW_MS = 5 * 60 * 1000;
const UNIQUE_ID_MODULUS = 1_000_000;

export type UniqueIdResult = {
  code: string;
  window: number;
  windowEndsAt: number;
};

export function getUniqueIdWindow(now = new Date()) {
  const window = Math.floor(now.getTime() / UNIQUE_ID_WINDOW_MS);

  return {
    window,
    windowEndsAt: (window + 1) * UNIQUE_ID_WINDOW_MS
  };
}

export function getCurrentPetUniqueId(petId: string, now = new Date()): UniqueIdResult {
  const secret = requireEnv("UNIQUE_ID_SECRET");
  const { window, windowEndsAt } = getUniqueIdWindow(now);
  const digest = createHmac("sha256", secret).update(`${petId}:${window}`).digest();
  const numericCode = digest.readUInt32BE(0) % UNIQUE_ID_MODULUS;

  return {
    code: numericCode.toString().padStart(6, "0"),
    window,
    windowEndsAt
  };
}
