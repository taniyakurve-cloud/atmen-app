"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main style={{ padding: "60px", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: "32px" }}>Atmen</h1>
      <p>Your daily emotional mirror.</p>

      <button
        onClick={() => router.push("/chat")}
        style={{
          marginTop: "20px",
          padding: "12px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Talk to me
      </button>
    </main>
  );
}