let _validated = false;

export function ensureEnv(): void {
  if (_validated) return;

  const missing: string[] = [];

  if (!process.env.ANTHROPIC_API_KEY?.trim()) missing.push('ANTHROPIC_API_KEY');
  if (!process.env.OPENAI_API_KEY?.trim()) missing.push('OPENAI_API_KEY');
  if (!process.env.REPLICATE_API_TOKEN?.trim()) missing.push('REPLICATE_API_TOKEN');

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}.\nCopy .env.example to .env.local and fill in your API keys.`,
    );
  }

  _validated = true;
}
