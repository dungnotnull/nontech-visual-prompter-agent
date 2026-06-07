import type { StructuredPrompt, SketchAnalysis, AddedTerm, StylePreset, AIModel, AspectRatio, ModelSettings } from '@/types';
import { DOMAIN_PROMPT_FORMULAS } from './domain-formulas';
import { mapDomainToAspectRatio } from '@/agents/intent-classifier';

export function buildSubjectLayer(subjects: SketchAnalysis['subjects']): string {
  if (subjects.length === 0) return '';

  const primary = subjects.find((s) => s.prominence === 'primary') || subjects[0];
  const secondary = subjects.filter((s) => s.prominence === 'secondary');

  let layer = primary.description;

  if (secondary.length > 0) {
    const secondaryDesc = secondary.map((s) => s.description).join(', ');
    layer += `, with ${secondaryDesc}`;
  }

  return layer;
}

export function buildCompositionLayer(composition: SketchAnalysis['composition']): string {
  const parts: string[] = [];

  if (composition.framing) {
    parts.push(composition.framing);
  }

  if (composition.depth_layers >= 3) {
    parts.push('multiple depth layers, foreground midground background');
  } else if (composition.depth_layers >= 2) {
    parts.push('shallow depth of field');
  }

  return parts.join(', ');
}

export function pickLighting(domain: string, stylePreset?: StylePreset): string {
  if (stylePreset?.lighting) return stylePreset.lighting;

  const formula = DOMAIN_PROMPT_FORMULAS[domain as keyof typeof DOMAIN_PROMPT_FORMULAS];
  if (!formula) return 'soft natural light';

  const options = formula.lighting;
  return options[Math.floor(Math.random() * options.length)] ?? options[0];
}

export function pickQualityMarkers(domain: string): string {
  const formula = DOMAIN_PROMPT_FORMULAS[domain as keyof typeof DOMAIN_PROMPT_FORMULAS];
  if (!formula) return '8K, high quality, sharp focus';

  return formula.quality.join(', ');
}

export function pickColorGrading(stylePreset?: StylePreset): string {
  return stylePreset?.color_grading ?? 'natural color grading';
}

export function getNegativePrompt(domain: string): string {
  const formula = DOMAIN_PROMPT_FORMULAS[domain as keyof typeof DOMAIN_PROMPT_FORMULAS];
  return formula?.negative ?? 'blurry, low quality, watermark';
}

export function getModelSettings(model: AIModel, aspectRatio: AspectRatio): ModelSettings {
  const base: ModelSettings = { aspect_ratio: aspectRatio };

  switch (model) {
    case 'midjourney':
      return { ...base, stylize: 100 };
    case 'sdxl':
      return { ...base, cfg_scale: 7.5, steps: 30, sampler: 'DPM++ 2M Karras' };
    default:
      return base;
  }
}

export function buildPromptFromText(
  userText: string,
  domain: string,
  stylePreset?: StylePreset,
  culturalAdditions?: string,
): StructuredPrompt {
  const formula = DOMAIN_PROMPT_FORMULAS[domain as keyof typeof DOMAIN_PROMPT_FORMULAS];
  const addedTerms: AddedTerm[] = [];
  const aspectRatio = stylePreset?.aspect_ratio ?? mapDomainToAspectRatio(
    domain as Parameters<typeof mapDomainToAspectRatio>[0],
  ) as AspectRatio;

  const subject = userText;
  const style = stylePreset?.style ?? formula?.style ?? '';
  if (style) {
    addedTerms.push({
      term: style,
      reason_vi: 'Phong cách hình ảnh phù hợp với mục đích sử dụng',
      category: 'style',
    });
  }
  const composition = stylePreset?.special_instructions ?? (formula?.composition.join(', ') ?? '');
  if (composition) {
    addedTerms.push({
      term: composition,
      reason_vi: 'Bố cục phù hợp với thể loại ảnh này',
      category: 'composition',
    });
  }
  const lighting = pickLighting(domain, stylePreset);
  addedTerms.push({
    term: lighting,
    reason_vi: 'Ánh sáng chuyên nghiệp cho thể loại ảnh này',
    category: 'lighting',
  });
  const colorGrading = pickColorGrading(stylePreset);
  const quality = pickQualityMarkers(domain);
  addedTerms.push({
    term: quality,
    reason_vi: 'Từ khóa kỹ thuật giúp AI tạo ảnh chất lượng cao hơn',
    category: 'quality',
  });

  if (culturalAdditions) {
    addedTerms.push({
      term: culturalAdditions,
      reason_vi: 'Chi tiết văn hóa Việt Nam để ảnh trông địa phương hơn',
      category: 'cultural',
    });
  }

  const negativePrompt = stylePreset?.negative ?? getNegativePrompt(domain);
  const layers = [subject, style, composition, lighting, colorGrading, quality, culturalAdditions].filter(Boolean);
  const fullPrompt = layers.join(', ');

  const modelSettings = getModelSettings('dalle3', aspectRatio);

  const explanationVi = generateVietnameseExplanation(addedTerms, userText);

  return {
    subject,
    style,
    composition,
    lighting,
    color_grading: colorGrading,
    quality_markers: quality,
    negative_prompt: negativePrompt,
    cultural_additions: culturalAdditions,
    full_prompt: fullPrompt,
    explanation_vi: explanationVi,
    added_terms: addedTerms,
    recommended_aspect_ratio: aspectRatio,
    recommended_model_settings: modelSettings,
  };
}

export function buildPromptFromSketch(
  sketchAnalysis: SketchAnalysis,
  stylePreset?: StylePreset,
  culturalAdditions?: string,
): StructuredPrompt {
  const domain = sketchAnalysis.domain;
  const formula = DOMAIN_PROMPT_FORMULAS[domain as keyof typeof DOMAIN_PROMPT_FORMULAS];
  const addedTerms: AddedTerm[] = [];
  const aspectRatio = stylePreset?.aspect_ratio ?? sketchAnalysis.composition.implied_aspect_ratio;

  const subject = buildSubjectLayer(sketchAnalysis.subjects);
  const style = stylePreset?.style ?? formula?.style ?? '';
  if (style) {
    addedTerms.push({
      term: style,
      reason_vi: 'Phong cách hình ảnh phù hợp với mục đích sử dụng',
      category: 'style',
    });
  }

  const composition = buildCompositionLayer(sketchAnalysis.composition);
  if (composition) {
    addedTerms.push({
      term: composition,
      reason_vi: 'Bố cục dựa trên cách bạn vẽ phác thảo',
      category: 'composition',
    });
  }

  const lighting = pickLighting(domain, stylePreset);
  addedTerms.push({
    term: lighting,
    reason_vi: 'Ánh sáng chuyên nghiệp cho thể loại ảnh này',
    category: 'lighting',
  });

  const colorGrading = pickColorGrading(stylePreset);
  const quality = pickQualityMarkers(domain);
  addedTerms.push({
    term: quality,
    reason_vi: 'Từ khóa kỹ thuật giúp AI tạo ảnh chất lượng cao hơn',
    category: 'quality',
  });

  if (culturalAdditions) {
    addedTerms.push({
      term: culturalAdditions,
      reason_vi: 'Chi tiết văn hóa Việt Nam để ảnh trông địa phương hơn',
      category: 'cultural',
    });
  }

  const negativePrompt = stylePreset?.negative ?? getNegativePrompt(domain);
  const layers = [subject, style, composition, lighting, colorGrading, quality, culturalAdditions].filter(Boolean);
  const fullPrompt = layers.join(', ');

  const modelSettings = getModelSettings('dalle3', aspectRatio);
  const explanationVi = generateVietnameseExplanation(addedTerms, sketchAnalysis.user_description);

  return {
    subject,
    style,
    composition,
    lighting,
    color_grading: colorGrading,
    quality_markers: quality,
    negative_prompt: negativePrompt,
    cultural_additions: culturalAdditions,
    full_prompt: fullPrompt,
    explanation_vi: explanationVi,
    added_terms: addedTerms,
    recommended_aspect_ratio: aspectRatio,
    recommended_model_settings: modelSettings,
  };
}

function generateVietnameseExplanation(addedTerms: AddedTerm[], userText: string): string {
  if (addedTerms.length === 0) {
    return `Từ mô tả "${userText}", tôi đã tạo prompt cơ bản.`;
  }

  const summaries = addedTerms.map((t) => `"${t.term}" (${t.reason_vi})`);
  return `Từ "${userText}", tôi đã thêm: ${summaries.join('; ')}. Prompt này sẽ tạo ra hình ảnh chuyên nghiệp hơn mô tả gốc của bạn.`;
}
