import type { NextConfig } from "next";

// Next loads .env files before evaluating this config. Fail before export if a
// privileged key was accidentally placed in public, build-time configuration.
const publicKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (publicKey) {
  let allowed = publicKey.startsWith("sb_publishable_");
  if (publicKey.split(".").length === 3) {
    try {allowed = JSON.parse(Buffer.from(publicKey.split(".")[1],"base64url").toString()).role === "anon";} catch {allowed = false;}
  }
  if (!allowed) throw new Error("Public Supabase configuration requires an anon or publishable key.");
}

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    qualities: [75, 80, 95],
  },
  devIndicators: false,
};

export default nextConfig;
