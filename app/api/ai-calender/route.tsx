// // app/api/ai-chatbot/route.tsx
// import { NextRequest, NextResponse } from "next/server";

// export async function POST(req: NextRequest) {
//   try {
//     const { currentCrop, season, soil, region, water, activeTab, additionalInfo, lang } = await req.json();

//     const message = `The user is currently in the ${activeTab} season. They are growing: ${currentCrop}. The soil type is: ${soil}. The region is: ${region}. Water Availability: ${water}. Additional details: ${additionalInfo}.`;

//     const openRouterReply = await getOpenRouterReply(message, lang);
//     const reply = openRouterReply;

//     if (!reply || reply.trim() === "") {
//       return NextResponse.json({ reply: "⚠ No AI recommendations available. Please try again." });
//     }

//     // AI's response is expected to be a JSON string, which we return
//     return NextResponse.json({ reply });
//   } catch (error) {
//     console.error("Server error:", error);
//     return NextResponse.json({ error: "An internal server error occurred." }, { status: 500 });
//   }
// }

// // -----------------
// // Helper: OpenRouter
// async function getOpenRouterReply(message: string, lang: string) {
//   try {
//     const FREE_MODEL_ID = "deepseek/deepseek-chat-v3-0324";
//     const prompt = `You are a crop planning expert. Based on the user's input, generate a JSON object with a recommendation. The JSON must contain the following keys: "cropName" (a concise string), "plantingPeriod" (a string like "March"), "harvestingPeriod" (a string like "July"), and "recommendationText" (a brief explanation of the plan). The response must be in the ${lang} language. The entire output must be a single, valid JSON object, and nothing else.`;

//     const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
//       },
//       body: JSON.stringify({
//         model: FREE_MODEL_ID,
//         messages: [
//           { role: "system", content: prompt },
//           { role: "user", content: message },
//         ],
//       }),
//     });

//     if (!res.ok) {
//       console.error(`OpenRouter API error: ${res.status} ${res.statusText}`);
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
    const { currentCrop, season, soil, region, water, activeTab, additionalInfo, lang } = await req.json();

    const message = `The user is currently in the ${activeTab} season. They are growing: ${currentCrop}. The soil type is: ${soil}. The region is: ${region}. Water Availability: ${water}. Additional details: ${additionalInfo}.`;

    const openRouterReply = await getOpenRouterReply(message, lang);
    const reply = openRouterReply;

    if (!reply || reply.trim() === "") {
      return NextResponse.json({ reply: "⚠ No AI recommendations available. Please try again." });
    }

    // AI's response is expected to be a JSON string with both calendar and PDF data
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
    const prompt = `You are a crop planning expert. Based on the user's input, generate a JSON object with a complete crop plan. The JSON must have two keys: "calendarData" and "pdfContent".
    
    The "calendarData" object should contain:
    - "cropName" (string)
    - "plantingPeriod" (string, e.g., "March")
    - "harvestingPeriod" (string, e.g., "July")
    - "recommendationText" (a brief explanation of the plan)
    
    The "pdfContent" key should be a detailed, markdown-formatted string with sections for "Key Tasks," "Irrigation Schedule," "Pest Control," and "Harvesting Tips."
    
    The entire response must be a single, valid JSON object in the ${lang} language.`;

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