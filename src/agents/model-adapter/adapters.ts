import type { StructuredPrompt } from '@/types';

export function formatForDallE3(prompt: StructuredPrompt): string {
  return [
    `Create a ${prompt.style}.`,
    prompt.subject + '.',
    `The composition should be ${prompt.composition}, with ${prompt.lighting}.`,
    `Use ${prompt.color_grading} color grading.`,
    `The image should have ${prompt.quality_markers} quality.`,
    prompt.cultural_additions ? `${prompt.cultural_additions}.` : '',
  ]
    .filter(Boolean)
    .join(' ');
}

export function formatForMidjourney(
  prompt: StructuredPrompt,
  aspectRatio: string = '1:1',
  styleStrength: number = 100,
): string {
  const corePrompt = [
    prompt.subject,
    prompt.style,
    prompt.composition,
    prompt.lighting,
    prompt.color_grading,
    prompt.quality_markers,
    prompt.cultural_additions,
  ]
    .filter(Boolean)
    .join(', ');

  const params = [`--ar ${aspectRatio}`, `--v 6`, `--style raw`, styleStrength !== 100 ? `--stylize ${styleStrength}` : '']
    .filter(Boolean)
    .join(' ');

  return `${corePrompt} ${params}`.trim();
}

export function formatForSDXL(prompt: StructuredPrompt) {
  const positive = [
    'masterpiece',
    'best quality',
    'extremely detailed',
    prompt.subject,
    prompt.style,
    prompt.composition,
    prompt.lighting,
    prompt.color_grading,
    prompt.quality_markers,
  ]
    .filter(Boolean)
    .join(', ');

  const negative = [
    prompt.negative_prompt,
    'nsfw',
    'worst quality',
    'low quality',
    'normal quality',
    'jpeg artifacts',
    'signature',
    'watermark',
    'username',
    'ugly',
    'poorly drawn',
    'bad anatomy',
  ]
    .filter(Boolean)
    .join(', ');

  return {
    positive,
    negative,
    cfg_scale: 7.5,
    steps: 30,
    sampler: 'DPM++ 2M Karras',
  };
}

export function formatForFlux(prompt: StructuredPrompt): string {
  return [
    `${prompt.subject}, captured in ${prompt.style}.`,
    `Lighting: ${prompt.lighting}.`,
    `Composition: ${prompt.composition}.`,
    `Color treatment: ${prompt.color_grading}.`,
    `Technical quality: ${prompt.quality_markers}.`,
    prompt.cultural_additions || '',
  ]
    .filter(Boolean)
    .join(' ');
}
