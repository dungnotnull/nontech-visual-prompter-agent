import type { ImageDomain } from '@/types';

export function classifyDomainFromSketch(
  textDomain: ImageDomain,
  sketchStructure: {
    subjectCount: number;
    hasTextSafeZones: boolean;
    isCloseUp: boolean;
    isWideLandscape: boolean;
    isDynamicComposition: boolean;
  },
): ImageDomain {
  const scores: Partial<Record<ImageDomain, number>> = {};

  scores[textDomain] = (scores[textDomain] || 0) + 0.5;

  const patternScores: Array<{ domain: ImageDomain; weight: number }> = [];

  if (sketchStructure.subjectCount === 1 && !sketchStructure.isWideLandscape) {
    patternScores.push(
      { domain: 'product_photography', weight: 0.3 },
      { domain: 'portrait_avatar', weight: 0.2 },
    );
  }

  if (sketchStructure.subjectCount > 1) {
    patternScores.push(
      { domain: 'social_media_banner', weight: 0.2 },
      { domain: 'marketing_poster', weight: 0.2 },
    );
  }

  if (sketchStructure.isWideLandscape) {
    patternScores.push(
      { domain: 'landscape', weight: 0.3 },
      { domain: 'architecture', weight: 0.2 },
    );
  }

  if (sketchStructure.isCloseUp) {
    patternScores.push(
      { domain: 'product_photography', weight: 0.2 },
      { domain: 'food_photography', weight: 0.2 },
    );
  }

  if (sketchStructure.hasTextSafeZones) {
    patternScores.push(
      { domain: 'social_media_banner', weight: 0.2 },
      { domain: 'youtube_thumbnail', weight: 0.2 },
    );
  }

  if (sketchStructure.isDynamicComposition) {
    patternScores.push(
      { domain: 'fashion', weight: 0.2 },
      { domain: 'concept_art', weight: 0.2 },
    );
  }

  for (const { domain, weight } of patternScores) {
    scores[domain] = (scores[domain] || 0) + weight;
  }

  let bestDomain: ImageDomain = textDomain;
  let bestScore = 0;

  for (const [domain, score] of Object.entries(scores) as [ImageDomain, number][]) {
    if (score > bestScore) {
      bestScore = score;
      bestDomain = domain;
    }
  }

  return bestDomain;
}

export function extractSketchStructure(subjects: Array<{ scale: string; position: string }>): {
  subjectCount: number;
  hasTextSafeZones: boolean;
  isCloseUp: boolean;
  isWideLandscape: boolean;
  isDynamicComposition: boolean;
} {
  const positions = subjects.map((s) => s.position);
  const scales = subjects.map((s) => s.scale);

  return {
    subjectCount: subjects.length,
    hasTextSafeZones: positions.length < 4,
    isCloseUp: scales.some((s) => s === 'close-up'),
    isWideLandscape: scales.some((s) => s === 'wide' || s === 'establishing'),
    isDynamicComposition: positions.some((p) => p === 'left' || p === 'right') && positions.some((p) => p === 'top' || p === 'bottom'),
  };
}
