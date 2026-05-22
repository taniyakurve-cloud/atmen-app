export async function POST(req: Request) {
  const body = await req.json();
  const message = body?.message?.toLowerCase() || "";

  // 🌞 MORNING MODE
  if (message.includes("morning")) {
  const cards = [
    "🌿 The Gentle Beginning — Today does not ask for urgency, only presence.",
    "🌙 The Inner Light — Even if you feel unclear, something in you already knows the way.",
    "☀️ The Soft Reset — You are allowed to begin again without punishment.",
  ];

  return Response.json({
    reply:
      "🃏 Your Card:\n\n" +
      cards[Math.floor(Math.random() * cards.length)] +
      "\n\n✨ This is what your energy is holding today.",
  });
}

  // 🌙 NIGHT MODE (NEW)
  if (message.includes("night")) {
    return Response.json({
      reply:
        "🌙 Night Reflection\n\nTell me everything you’re carrying today. No filtering. No fixing. Just release it here.\n\nAnd if it feels heavy… I’ll help you reframe it gently.",
    });
  }

  // 💬 DEFAULT MODE
  if (message.includes("overwhelm")) {
    return Response.json({
      reply:
        "Hey… slow down with me for a second. You don’t have to solve everything right now.",
    });
  }

  if (message.includes("sad")) {
    return Response.json({
      reply:
        "I hear you. You don’t have to hold this alone. Want to tell me more?",
    });
  }

  return Response.json({
    reply:
      "I’m here with you. Tell me what’s really going on underneath it all.",
  });
}