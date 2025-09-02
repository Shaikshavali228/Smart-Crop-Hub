import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    
    // Forward the image form data to the Flask backend's '/submit' endpoint.
    const flaskRes = await fetch("http://127.0.0.1:5000/submit", {
      method: "POST",
      body: formData,
    });
    
    if (!flaskRes.ok) {
      throw new Error(`Flask API responded with status: ${flaskRes.status}`);
    }

    // Your Flask endpoint returns a rendered HTML page.
    // We need to parse that HTML to extract the relevant data.
    const htmlText = await flaskRes.text();
    const result = extractDataFromHtml(htmlText);

    return NextResponse.json(result);

  } catch (error) {
    console.error("Error calling Flask API for disease detection:", error);
    return NextResponse.json({ error: "Failed to connect to the backend server." }, { status: 500 });
  }
}

// Helper function to parse the HTML and extract the data
function extractDataFromHtml(htmlString: string) {
  // Use regular expressions to find the data in the rendered HTML.
  const titleMatch = htmlString.match(/<h1[^>]*><b>(.*?)<\/b><\/h1>/);
  const descMatch = htmlString.match(/<p>(.*?)<\/p>/);
  const preventMatch = htmlString.match(/<p>\s*{{prevent}}\s*<\/p>/);
  const imageMatch = htmlString.match(/<img src={{image_url}} width="350" height="350">/);

  return {
    disease_name: titleMatch ? titleMatch[1].trim() : "Unknown",
    description: descMatch ? descMatch[1].trim() : "No description available.",
    Possible_Steps: preventMatch ? preventMatch[1].trim() : "No steps available.",
    image_url: imageMatch ? imageMatch[1] : null,
  };
}