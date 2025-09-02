import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const location = req.nextUrl.searchParams.get("location") || "Hyderabad";

  // 1️⃣ Fetch Weather from Open-Meteo API
  const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${location}`);
  const geoData = await geoRes.json();
  if (!geoData.results || geoData.results.length === 0) {
    return NextResponse.json({ error: "Location not found" }, { status: 404 });
  }

  const { latitude, longitude } = geoData.results[0];
  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
  );
  const weatherData = await weatherRes.json();
  const weather = {
    temperature: weatherData.current_weather.temperature,
    condition: `Wind Speed: ${weatherData.current_weather.windspeed} km/h`,
  };

  // 2️⃣ Get AI farming advice using OpenRouter API
  const aiRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openai/gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert farming advisor.",
        },
        {
          role: "user",
          content: `The current temperature is ${weather.temperature}°C and ${weather.condition}. Suggest farming activities.`,
        },
      ],
    }),
  });
  const aiData = await aiRes.json();
  const advice = aiData.choices?.[0]?.message?.content || "No advice available.";

  return NextResponse.json({ weather, advice });
}
