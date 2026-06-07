import { readFileSync } from 'fs';
import path from 'path';
import type { CulturalContext } from '@/types';

let _keywords: Record<string, CulturalContext> | null = null;

function loadCulturalKeywords(): Record<string, CulturalContext> {
  if (_keywords) return _keywords;

  const jsonPath = path.join(
    process.cwd(),
    'src',
    'data',
    'vietnamese-art-context',
    'cultural-keywords.json',
  );
  const raw = readFileSync(jsonPath, 'utf-8');
  _keywords = JSON.parse(raw);
  return _keywords!;
}

export function detectCulturalContext(userText: string): string | null {
  const keywords = loadCulturalKeywords();
  const lower = userText.toLowerCase();

  for (const [trigger, context] of Object.entries(keywords)) {
    if (lower.includes(trigger)) {
      const additions: string[] = [];

      if (context.visual_elements) {
        additions.push(context.visual_elements.slice(0, 3).join(', '));
      }
      if (context.atmosphere) {
        additions.push(context.atmosphere);
      }
      if (context.style_addition) {
        additions.push(context.style_addition);
      }

      return additions.join(', ');
    }
  }

  return null;
}

export function injectCulturalContext(
  prompt: string,
  culturalContext: string | null,
): string {
  if (!culturalContext) return prompt;
  return `${prompt}, ${culturalContext}`;
}
