import { NextRequest, NextResponse } from "next/server";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = "mistralai/mixtral-8x7b-instruct";

const codeToName = (code: string) => {
  switch ((code || "en").toLowerCase()) {
    case "hi":
      return "Hindi";
    case "ta":
      return "Tamil";
    case "te":
      return "Telugu";
    default:
      return "English";
  }
};

export async function POST(req: NextRequest) {
  try {
    const { crop, language = "en" } = await req.json();

    if (!crop || typeof crop !== "string" || !crop.trim()) {
      return NextResponse.json({ error: "Please provide a valid crop name." }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY || process.env.MIXTRAL_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing OPENROUTER_API_KEY or MIXTRAL_API_KEY in environment." },
        { status: 500 }
      );
    }

    const languageName = codeToName(language);

    const masterPrompt = `
You are an AI-powered Virtual Farm Guide.
Crop: "${crop}"
All user-facing text (narration and animation_cue) must be in ${languageName}.

Return STRICT JSON ONLY with this shape:
{
  "crop_name": "<name>",
  "animation_script": [
    {
      "step": 1,
      "title": "<short title in ${languageName}>",
      "animation_cue": "<short visual instruction in ${languageName}>",
      "narration": "<1-2 short sentences in ${languageName}>",
      "action_keywords": ["verb","verb"],
      "durationSec": 6,
      "tip": "<short tip in ${languageName}>"
    }
    // 9-12 steps total covering the crop lifecycle
  ],
  "final_message": "<final encouraging line in ${languageName}>"
}

Rules:
- JSON only (no markdown or any additional text).
- Keep sentences short and farmer-friendly.
- Steps must be crop-specific (procedures differ by crop).
`;

    const body = {
      model: MODEL,
      messages: [
        { role: "system", content: "You MUST return valid JSON only. No surrounding text." },
        { role: "user", content: masterPrompt },
      ],
      temperature: 0.45,
      max_tokens: 1600,
      // Ask OpenRouter to return a JSON object if supported
      response_format: { type: "json_object" },
    };

    const resp = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!resp.ok) {
      const t = await resp.text();
      return NextResponse.json({ error: `OpenRouter error: ${t}` }, { status: resp.status });
    }

    const data = await resp.json();
    const content = data?.choices?.[0]?.message?.content ?? data?.choices?.[0]?.message ?? null;

    // content could already be an object (when response_format used) or a string
    let parsed: any = null;
    if (typeof content === "object") {
      parsed = content;
    } else if (typeof content === "string") {
      try {
        parsed = JSON.parse(content);
      } catch {
        const m = content.match(/\{[\s\S]*\}/);
        if (m) parsed = JSON.parse(m[0]);
      }
    }

    if (!parsed || !Array.isArray(parsed.animation_script)) {
      return NextResponse.json(
        { error: "AI returned invalid JSON (animation_script missing).", raw: typeof content === "string" ? content.slice(0, 1200) : content },
        { status: 500 }
      );
    }

    // Normalize entries: ensure numbers, clamp durations
    parsed.animation_script = parsed.animation_script
      .slice(0, 12)
      .map((s: any, idx: number) => ({
        step: Number.isFinite(Number(s.step)) ? Number(s.step) : idx + 1,
        title: String(s.title ?? `Step ${idx + 1}`),
        animation_cue: String(s.animation_cue ?? ""),
        narration: String(s.narration ?? ""),
        action_keywords: Array.isArray(s.action_keywords) ? s.action_keywords : [],
        durationSec: Math.max(2, Math.min(30, parseInt(String(s.durationSec ?? 6)) || 6)),
        tip: String(s.tip ?? ""),
      }));

    if (parsed.animation_script.length < 6) {
      // accept shorter but warn
      console.warn("AI returned less than 6 steps for", crop);
    }

    return NextResponse.json(parsed);
  } catch (e: any) {
    console.error("crop-guide API error:", e);
    return NextResponse.json({ error: e?.message ?? "Unknown server error" }, { status: 500 });
  }
}
