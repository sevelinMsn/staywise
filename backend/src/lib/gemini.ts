type GenerateReplyInput = {
  systemInstruction: string;
  userMessage: string;
};

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: {
    message?: string;
  };
};

const FALLBACK_MODELS = [
  "gemini-3.8-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.5-flash",
  "gemini-flash-lite-latest",
  "gemini-flash-latest",
  "gemini-3.1-flash-lite",
];

export function isGeminiConfigured() {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

function modelCandidates() {
  const preferred = process.env.GEMINI_MODEL?.trim();
  const models = preferred ? [preferred, ...FALLBACK_MODELS] : FALLBACK_MODELS;
  return [...new Set(models)];
}

function isRetryable(message: string) {
  const lower = message.toLowerCase();
  return (
    lower.includes("high demand") ||
    lower.includes("try again") ||
    lower.includes("unavailable") ||
    lower.includes("overloaded") ||
    lower.includes("resource_exhausted") ||
    lower.includes("no longer available") ||
    lower.includes("not found") ||
    lower.includes("quota")
  );
}

async function callGeminiModel(
  apiKey: string,
  model: string,
  input: GenerateReplyInput
) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: input.systemInstruction }],
      },
      contents: [
        {
          role: "user",
          parts: [{ text: input.userMessage }],
        },
      ],
    }),
  });

  const data = (await response.json()) as GeminiResponse;

  if (!response.ok) {
    throw new Error(data.error?.message || `Gemini request failed (${model}).`);
  }

  const text = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("")
    .trim();

  if (!text) {
    throw new Error(`Gemini returned an empty reply (${model}).`);
  }

  return text;
}

export async function generateGeminiReply(input: GenerateReplyInput) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    throw new Error("Gemini is not configured. Set GEMINI_API_KEY in backend/.env.");
  }

  const models = modelCandidates();
  let lastError: Error | null = null;

  for (const model of models) {
    try {
      const reply = await callGeminiModel(apiKey, model, input);
      console.log(`ASK AI answered with model: ${model}`);
      return reply;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (!isRetryable(lastError.message)) {
        throw lastError;
      }
      console.warn(`Gemini model ${model} failed, trying next:`, lastError.message);
    }
  }

  throw lastError || new Error("Gemini request failed.");
}
