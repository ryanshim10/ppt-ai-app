import OpenAI from 'openai';

export interface LLMConfig {
  apiKey: string;
  baseUrl: string;
  model: string;
}

export async function callLLM(config: LLMConfig, prompt: string): Promise<string> {
  const client = new OpenAI({
    apiKey: config.apiKey,
    baseURL: config.baseUrl
  });

  const response = await client.chat.completions.create({
    model: config.model,
    messages: [
      { role: 'system', content: 'You are a helpful assistant that helps create PPT content.' },
      { role: 'user', content: prompt }
    ],
    temperature: 0.7,
    max_tokens: 2000
  });

  return response.choices[0]?.message?.content || '';
}
