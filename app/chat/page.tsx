"use client";

import { useEffect, useState } from "react";

type Tab = "morning" | "day" | "night";

export default function Chat() {
  const [tab, setTab] = useState<Tab>("morning");
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [universe, setUniverse] = useState("");

  // 🌌 Universe daily message (persistent per day)
  useEffect(() => {
    const stored = localStorage.getItem("atmen_universe");
    const today = new Date().toDateString();

    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.date === today) {
        setUniverse(parsed.message);
        return;
      }
    }

    const messages = [
      "The universe is not asking you to rush. It is asking you to feel.",
      "You are not behind. You are unfolding.",
      "Something in you already knows the way home.",
    ];

    const msg = messages[Math.floor(Math.random() * messages.length)];

    localStorage.setItem(
      "atmen_universe",
      JSON.stringify({ date: today, message: msg })
    );

    setUniverse(msg);
  }, []);

  async function sendMessage(message: string) {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    setReply(data.reply);

    // 💾 store history
    const newHistory = [...history, message];
    setHistory(newHistory);
    localStorage.setItem("atmen_history", JSON.stringify(newHistory));
  }

  return (
    <main style={{ padding: "40px", fontFamily: "sans-serif", maxWidth: "600px" }}>
      
      <h1>Atmen</h1>
      <p style={{ opacity: 0.6 }}>your emotional mirror</p>

      {/* 🌌 Universe Banner */}
      <div style={{ margin: "20px 0", padding: "10px", background: "#faf5ff" }}>
        🌌 {universe}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => setTab("morning")}>🌞 Morning</button>
        <button onClick={() => setTab("day")}>💬 Day</button>
        <button onClick={() => setTab("night")}>🌙 Night</button>
      </div>

      {/* 🌞 MORNING */}
      {tab === "morning" && (
        <div style={{ marginTop: "30px" }}>
          <button onClick={() => sendMessage("morning")}>
            Draw Tarot Card
          </button>
        </div>
      )}

      {/* 💬 DAY */}
      {tab === "day" && (
        <div style={{ marginTop: "30px" }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What are you feeling?"
            style={{ padding: "10px", width: "100%" }}
          />

          <button onClick={() => sendMessage(input)} style={{ marginTop: "10px" }}>
            Send
          </button>

          {/* 💾 Mood history */}
          {history.length > 0 && (
            <div style={{ marginTop: "20px", fontSize: "12px", opacity: 0.6 }}>
              Recent moods: {history.slice(-5).join(" • ")}
            </div>
          )}
        </div>
      )}

      {/* 🌙 NIGHT */}
      {tab === "night" && (
        <div style={{ marginTop: "30px" }}>
          <textarea
            placeholder="Write everything you’re carrying..."
            style={{ width: "100%", height: "120px", padding: "10px" }}
            onBlur={(e) => sendMessage(e.target.value)}
          />
        </div>
      )}

      {/* 🪞 RESPONSE */}
      {reply && (
        <div style={{ marginTop: "40px", whiteSpace: "pre-wrap" }}>
          {reply}
        </div>
      )}
    </main>
  );
}