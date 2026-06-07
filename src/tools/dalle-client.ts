import OpenAI from 'openai';
import type { AspectRatio } from '@/types';
import { ensureEnv } from './env';

let _client: OpenAI | null = null;

function getClient(): OpenAI {
  if (!_client) {
    ensureEnv();
    _client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });
  }
  return _client;
}

const ASPECT_RATIO_TO_DALLE_SIZE: Record<string, '1024x1024' | '1792x1024' | '1024x1792'> = {
  '1:1': '1024x1024',
  '16:9': '1792x1024',
  '9:16': '1024x1792',
  '4:3': '1024x1024',
  '3:2': '1024x1024',
  '4:5': '1024x1024',
  '2:3': '1024x1024',
  '3:4': '1024x1024',
};

export async function generateDallE3(
  prompt: string,
  aspectRatio: AspectRatio = '1:1',
): Promise<string> {
  const client = getClient();
  const size = ASPECT_RATIO_TO_DALLE_SIZE[aspectRatio] || '1024x1024';

  const response = await client.images.generate({
    model: 'dall-e-3',
    prompt,
    size,
    quality: 'hd',
    n: 1,
  });

  return response.data?.[0]?.url ?? '';
}
