/**
 * OllamaService
 *
 * Local Qwen3 connection through Ollama.
 *
 * Frontend NEVER talks directly to Ollama.
 * Backend -> Ollama -> Qwen3
 */

const OLLAMA_URL =
  process.env.OLLAMA_URL || 'http://localhost:11434';

const OLLAMA_MODEL =
  process.env.OLLAMA_MODEL || 'qwen3:8b';

export interface OllamaMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface OllamaResponse {
  model: string;
  message: {
    role: string;
    content: string;
  };
  done: boolean;
}

export async function askQwen(
  systemPrompt: string,
  userPrompt: string
): Promise<string> {

  const response = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json'
    },

    body: JSON.stringify({
      model: OLLAMA_MODEL,

      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: userPrompt
        }
      ],

      stream: false,

      options: {
        temperature: 0.1
      }
    })
  });

  if (!response.ok) {
    const errorText = await response.text();

    throw new Error(
      `Ollama request failed (${response.status}): ${errorText}`
    );
  }

  const data =
    await response.json() as OllamaResponse;

  if (!data.message?.content) {
    throw new Error(
      'Qwen3 returned an empty response'
    );
  }

  return data.message.content;
}

export async function checkOllamaHealth(): Promise<boolean> {
  try {
    const response = await fetch(
      `${OLLAMA_URL}/api/tags`
    );

    return response.ok;
  } catch {
    return false;
  }
}

export function getQwenModel(): string {
  return OLLAMA_MODEL;
}