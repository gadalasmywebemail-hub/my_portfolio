"use client";

import dynamic from "next/dynamic";

// Load the WebGL field client-side only (no SSR) so static export stays clean.
const ParticleField = dynamic(
  () => import("./ParticleField").then((m) => m.ParticleField),
  { ssr: false }
);

export function Universe() {
  return <ParticleField />;
}
