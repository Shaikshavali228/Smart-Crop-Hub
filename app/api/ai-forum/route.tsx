let chatHistory: { user: string; text: string; time: number }[] = [];

export async function GET() {
  return new Response(JSON.stringify({ messages: chatHistory }), {
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(req: Request) {
  const { user, text } = await req.json();
  chatHistory.push({ user, text, time: Date.now() });
  return new Response(JSON.stringify({ success: true }), {
    headers: { "Content-Type": "application/json" },
  });
}
