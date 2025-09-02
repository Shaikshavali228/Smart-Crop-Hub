// app/api/ai-chatbot/route.tsx
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message, lang } = await req.json();

    const openRouterReply = await getOpenRouterReply(message, lang);
    const reply = openRouterReply;

    if (!reply || reply.trim() === "") {
      return NextResponse.json({ reply: "⚠ No AI recommendations available. Please try again." });
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Server error:", error);
    return NextResponse.json({ error: "An internal server error occurred." }, { status: 500 });
  }
}

// -----------------
// Helper: OpenRouter
async function getOpenRouterReply(message: string, lang: string) {
  try {
    const FREE_MODEL_ID = "deepseek/deepseek-chat-v3-0324";
    const prompt = `You are an expert crop rotation planner. Provide a recommendation for the next crops based on the user's input. Answer in a maximum of 3-4 concise sentences, formatted as a paragraph. The response must be in the ${lang} language.`;
    
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      },
      body: JSON.stringify({
        model: FREE_MODEL_ID,
        messages: [
          { role: "system", content: prompt },
          { role: "user", content: message },
        ],
      }),
    });

    if (!res.ok) {
      console.error(`OpenRouter API error: ${res.status} ${res.statusText}`);
      return null;
    }

    const data = await res.json();
    return data?.choices?.[0]?.message?.content || null;
  } catch (err) {
    console.error("OpenRouter error:", err);
    return null;
  }
}