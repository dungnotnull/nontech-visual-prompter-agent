import type { StructuredPrompt } from '@/types';

export interface QualityScore {
  overall: number;
  layers_present: string[];
  layers_missing: string[];
  is_professional: boolean;
  issues: string[];
}

export function scorePromptQuality(prompt: StructuredPrompt): QualityScore {
  const layers: Array<{ name: string; content: string }> = [
    { name: 'subject', content: prompt.subject },
    { name: 'style', content: prompt.style },
    { name: 'composition', content: prompt.composition },
    { name: 'lighting', content: prompt.lighting },
    { name: 'color_grading', content: prompt.color_grading },
    { name: 'quality_markers', content: prompt.quality_markers },
    { name: 'negative_prompt', content: prompt.negative_prompt },
  ];

  const layers_present: string[] = [];
  const layers_missing: string[] = [];
  const issues: string[] = [];

  for (const layer of layers) {
    if (layer.content && layer.content.trim().length > 0) {
      layers_present.push(layer.name);
    } else {
      layers_missing.push(layer.name);
      issues.push(`Missing layer: ${layer.name}`);
    }
  }

  const genericWords = ['beautiful', 'nice', 'good', 'amazing', 'pretty', 'wonderful', 'great', 'awesome'];
  for (const word of genericWords) {
    if (prompt.full_prompt.toLowerCase().includes(word)) {
      issues.push(`Contains generic word: "${word}" — replace with specific vocabulary`);
    }
  }

  if (prompt.subject.length < 10) {
    issues.push('Subject description is too short — needs more detail');
  }

  if (prompt.negative_prompt.length < 5) {
    issues.push('Negative prompt is too short — add more exclusions');
  }

  const completenessScore = (layers_present.length / 7) * 60;
  const qualityScore = Math.max(0, 40 - issues.length * 5);
  const overall = Math.round(Math.min(100, completenessScore + qualityScore));

  return {
    overall,
    layers_present,
    layers_missing,
    is_professional: overall >= 70 && layers_missing.length <= 1,
    issues,
  };
}

export function isTooGeneric(prompt: string): boolean {
  const words = prompt.split(/[\s,]+/).filter((w) => w.length > 0);
  if (words.length < 8) return true;

  const specificTerms = [
    'photography', 'lighting', 'composition', '8K', 'studio', 'portrait',
    'editorial', 'commercial', 'style', 'angle', 'shot', 'lens',
    'resolution', 'quality', 'background', 'foreground', 'professional',
  ];

  const hasSpecificTerms = specificTerms.some((term) =>
    words.some((w) => w.toLowerCase().includes(term)),
  );

  return !hasSpecificTerms;
}
