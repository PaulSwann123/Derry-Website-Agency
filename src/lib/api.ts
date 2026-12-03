import "server-only";
import { NextResponse } from "next/server";

export const json = (status: number, body: Record<string, unknown>) => NextResponse.json(body, { status });

/** Rejects cross-site form posts (defence in depth alongside SameSite cookies). */
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // same-origin navigations from some browsers omit Origin
  try {
    return new URL(origin).host === new URL(request.url).host || new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}
