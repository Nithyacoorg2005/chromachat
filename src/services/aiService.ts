// This is your new "AI Brain" service

// This is the interface for the AI's response
export interface AiPhrase {
  phrase: string;
  emoji: string; // Let's ask the AI for an emoji to make the UI cooler!
}

// NOTE: Leave apiKey as ""
// The environment will automatically provide it.
const apiKey = "";
const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

// The schema we want the AI to return
const responseSchema = {
  type: "ARRAY",
  items: {
    type: "OBJECT",
    properties: {
      phrase: { type: "STRING" },
      emoji: { type: "STRING" }
    }
  }
};

export async function fetchAiIntents(object: string): Promise<AiPhrase[]> {
  // 1. Create a very specific prompt
  const systemPrompt = "You are an assistive communication app for users with aphasia. Your tone is simple, clear, and direct. The user is pointing their camera at an object. Generate 3 short, common, first-person intent phrases related to that object. Include a relevant emoji for each phrase.";
  const userQuery = `Object detected: "${object}"`;

  // 2. Construct the API payload
  const payload = {
    contents: [{
      parts: [{ text: userQuery }]
    }],
    systemInstruction: {
      parts: [{ text: systemPrompt }]
    },
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      temperature: 0.8, // Add a little creativity
    }
  };

  // 3. Make the API call with retries
  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      console.error("API Error Response:", await response.text());
      return [];
    }

    const result = await response.json();
    
    // 4. Parse the JSON response
    const jsonText = result.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!jsonText) {
      console.error("No valid response text from AI.");
      return [];
    }

    const phrases: AiPhrase[] = JSON.parse(jsonText);
    return phrases;

  } catch (error) {
    console.error("Failed to fetch AI intents:", error);
    return [];
  }
}
