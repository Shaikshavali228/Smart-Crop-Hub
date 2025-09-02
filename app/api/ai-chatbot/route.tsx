// // app/api/ai-chatbot/route.tsx
// import { NextRequest, NextResponse } from "next/server";

// export async function POST(req: NextRequest) {
//   try {
//     const { message } = await req.json();

//     // 1️⃣ Make the API call to OpenRouter with a free model
//     const openRouterReply = await getOpenRouterReply(message);

//     if (!openRouterReply || openRouterReply.trim() === "") {
//       return NextResponse.json({ reply: "⚠ No reply from the OpenRouter model" });
//     }

//     return NextResponse.json({ reply: openRouterReply });
//   } catch (error) {
//     console.error("Server error:", error);
//     return NextResponse.json({ error: "An internal server error occurred." }, { status: 500 });
//   }
// }

// // -----------------
// // Helper: OpenRouter
// async function getOpenRouterReply(message: string) {
//   try {
//     // You can replace "deepseek/deepseek-chat-v3-0324" with any other free model ID from OpenRouter
//     const FREE_MODEL_ID = "deepseek/deepseek-chat-v3-0324";

//     const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
//       },
//       body: JSON.stringify({
//         model: FREE_MODEL_ID,
//         messages: [
//           { role: "system", content: "You are a helpful and friendly AI assistant." },
//           { role: "user", content: message },
//         ],
//       }),
//     });

//     if (!res.ok) {
//       console.error(`OpenRouter API error: ${res.status} ${res.statusText}`);
//       const errorData = await res.json();
//       console.error("OpenRouter API error details:", errorData);
//       return null;
//     }

//     const data = await res.json();
//     return data?.choices?.[0]?.message?.content || null;
//   } catch (err) {
//     console.error("OpenRouter error:", err);
//     return null;
//   }
// }

// app/api/ai-chatbot/route.tsx
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message, lang } = await req.json();

    const openRouterReply = await getOpenRouterReply(message, lang);

    if (!openRouterReply || openRouterReply.trim() === "") {
      return NextResponse.json({ reply: "⚠ No reply from the AI model" });
    }

    return NextResponse.json({ reply: openRouterReply });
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
    
    // Updated prompt for multilingual, concise responses
    const prompt = `You are a helpful and friendly AI assistant. You must answer the following user's question in the ${lang} language. Limit your response to a maximum of 3 to 4 sentences.`;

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
      const errorData = await res.json();
      console.error("OpenRouter API error details:", errorData);
      return null;
    }

    const data = await res.json();
    return data?.choices?.[0]?.message?.content || null;
  } catch (err) {
    console.error("OpenRouter error:", err);
    return null;
  }
}