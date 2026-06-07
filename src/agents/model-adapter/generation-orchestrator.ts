import type { StructuredPrompt, AIModel } from '@/types';
import { formatForDallE3, formatForFlux, formatForMidjourney, formatForSDXL } from '@/agents/model-adapter/adapters';
import { alternateLighting, alternateComposition } from '@/agents/prompt-architect/variation-engine';

export function formatForModel(prompt: StructuredPrompt, model: AIModel): string {
  const aspectRatio = prompt.recommended_aspect_ratio;

  switch (model) {
    case 'dalle3':
      return formatForDallE3(prompt);
    case 'flux':
      return formatForFlux(prompt);
    case 'midjourney':
      return formatForMidjourney(prompt, aspectRatio);
    case 'sdxl':
      return formatForSDXL(prompt).positive;
    default:
      return prompt.full_prompt;
  }
}

export function buildVariations(basePrompt: StructuredPrompt): StructuredPrompt[] {
  return [
    { ...basePrompt, variation_label: 'Phiên bản gốc' },
    {
      ...basePrompt,
      lighting: alternateLighting(basePrompt.lighting),
      variation_label: 'Ánh sáng khác',
    },
    {
      ...basePrompt,
      quality_markers: basePrompt.quality_markers + ', hyperrealistic, photorealistic, ultra-detailed',
      variation_label: 'Chân thực hơn',
    },
    {
      ...basePrompt,
      composition: alternateComposition(basePrompt.composition),
      variation_label: 'Góc nhìn khác',
    },
  ];
}
