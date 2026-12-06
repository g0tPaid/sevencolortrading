import { createCipheriv, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };

export async function POST(req: NextRequest) {
  const secret = process.env.ADS_ATTRIBUTION_KEY;
  if (!secret || !/^[a-f0-9]{64}$/.test(secret)) return NextResponse.json({ ref: null }, { headers });
  if (req.headers.get("origin") !== "https://sourcing.center" && process.env.NODE_ENV === "production") {
    return NextResponse.json({ ref: null }, { headers, status: 403 });
  }
  const size = Number(req.headers.get("content-length") ?? 0);
  if (size > 2048) return NextResponse.json({ ref: null }, { headers, status: 413 });
  let input: { gclid?: unknown };
  try { input = await req.json(); } catch { return NextResponse.json({ ref: null }, { headers }); }
  const gclid = input?.gclid;
  if (typeof gclid !== "string" || !/^[A-Za-z0-9_-]{8,180}$/.test(gclid)) return NextResponse.json({ ref: null }, { headers });
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", Buffer.from(secret, "hex"), iv);
  cipher.setAAD(Buffer.from("sourcing-center-ad-ref-v1"));
  const now = Math.floor(Date.now() / 1000);
  const sealed = Buffer.concat([cipher.update(JSON.stringify({ g: gclid, t: now })), cipher.final()]);
  const ref = Buffer.concat([iv, cipher.getAuthTag(), sealed]).toString("base64url");
  return NextResponse.json({ ref }, { headers });
}
