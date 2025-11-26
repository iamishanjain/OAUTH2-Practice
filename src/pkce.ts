import crypto from "crypto";

export function genearteRandomStrin(length = 64): string {
  return crypto.randomBytes(length).toString("hex");
}

function base64UrlEncode(buf: Buffer) {
  return buf
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

export function generateCodeVErifier(): string {
  return base64UrlEncode(crypto.randomBytes(64));
}

export function generateCodeChallenger(verifier: string): string {
  const hash = crypto.createHash("sha256").update(verifier).digest();
  return base64UrlEncode(hash);
}
