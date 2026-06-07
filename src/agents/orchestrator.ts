import type { StructuredPrompt, SketchAnalysis, AIModel, StylePreset, GenerationSession, GeneratedImage } from '@/types';
import { classifyDomain, detectLanguage } from '@/agents/intent-classifier';
import { buildPromptFromText, buildPromptFromSketch } from '@/agents/prompt-architect/layer-builder';
import { detectCulturalContext } from '@/agents/prompt-architect/cultural-context-injector';
import { getStylePreset, getDefaultPreset, loadStylePresets } from '@/agents/style-library/style-manager';
import { scorePromptQuality } from '@/agents/prompt-architect/quality-validator';
import { analyzeSketch } from '@/agents/sketch-analyzer/vision-analyzer';
import { detectComposition } from '@/agents/sketch-analyzer/composition-detector';
import { classifyDomainFromSketch, extractSketchStructure } from '@/agents/sketch-analyzer/intent-classifier';
import {
  buildVariations,
  formatForModel,
} from '@/agents/model-adapter/generation-orchestrator';
import { generateDallE3 } from '@/tools/dalle-client';
import { generateFlux, generateSDXL } from '@/tools/replicate-client';
import { formatForSDXL } from '@/agents/model-adapter/adapters';

export interface GenerationInput {
  userText: string;
  stylePresetId?: string;
  targetModel?: AIModel;
  sketchImageBase64?: string;
  sketchWidth?: number;
  sketchHeight?: number;
}

export interface GenerationResult {
  sketchAnalysis: SketchAnalysis;
  prompt: StructuredPrompt;
  variations: StructuredPrompt[];
  formattedPrompts: string[];
  images: GeneratedImage[];
  culturalContext: string | null;
  domain: string;
  selectedStyle: StylePreset;
  qualityScore: number;
}

export async function runPipeline(input: GenerationInput): Promise<GenerationResult> {
  const model = input.targetModel ?? 'dalle3';
  const stylePreset = input.stylePresetId
    ? (getStylePreset(input.stylePresetId) ?? getDefaultPreset())
    : getDefaultPreset();
  const culturalContext = detectCulturalContext(input.userText);
  const textDomain = classifyDomain(input.userText);
  const language = detectLanguage(input.userText);

  let sketchAnalysis: SketchAnalysis;

  if (input.sketchImageBase64) {
    const visionResult = await analyzeSketch(input.sketchImageBase64, input.userText);

    const sketchStructure = extractSketchStructure(visionResult.subjects);
    const refinedDomain = classifyDomainFromSketch(textDomain, sketchStructure);

    let composition = visionResult.composition;
    if (!composition.implied_aspect_ratio || composition.implied_aspect_ratio === '1:1') {
      composition = detectComposition({
        subjects: visionResult.subjects.map((s) => ({ position: s.position, scale: s.scale })),
        sketchMetadata: input.sketchWidth && input.sketchHeight
          ? { width: input.sketchWidth, height: input.sketchHeight }
          : undefined,
      });
    }

    sketchAnalysis = {
      subjects: visionResult.subjects,
      composition,
      environment: visionResult.environment,
      domain: refinedDomain,
      use_case: visionResult.use_case || refinedDomain,
      aspect_ratio: composition.implied_aspect_ratio,
      user_description: input.userText,
      user_language: language,
      cultural_context: culturalContext ? 'vietnamese' : 'neutral',
      seasonal_context: visionResult.seasonal_context,
    };
  } else {
    sketchAnalysis = {
      subjects: [
        { description: input.userText, position: 'center', scale: 'medium', prominence: 'primary' },
      ],
      composition: {
        framing: 'centered',
        depth_layers: 2,
        text_safe_zones: [],
        implied_aspect_ratio: stylePreset.aspect_ratio,
      },
      environment: { setting: '', mood: '', time_of_day: '' },
      domain: textDomain,
      use_case: textDomain,
      aspect_ratio: stylePreset.aspect_ratio,
      user_description: input.userText,
      user_language: language,
      cultural_context: culturalContext ? 'vietnamese' : 'neutral',
    };
  }

  const prompt = input.sketchImageBase64
    ? buildPromptFromSketch(sketchAnalysis, stylePreset, culturalContext ?? undefined)
    : buildPromptFromText(input.userText, sketchAnalysis.domain, stylePreset, culturalContext ?? undefined);

  const variations = buildVariations(prompt);
  const formattedPrompts = variations.map((v) => formatForModel(v, model));

  const qualityResult = scorePromptQuality(prompt);

  const images: GeneratedImage[] = [];
  for (let i = 0; i < variations.length; i++) {
    const formatted = formattedPrompts[i]!;
    let url = '';
    try {
      switch (model) {
        case 'dalle3':
          url = await generateDallE3(formatted, prompt.recommended_aspect_ratio);
          break;
        case 'flux': {
          const aspectParts = prompt.recommended_aspect_ratio.split(':');
          const w = parseInt(aspectParts[0]!, 10);
          const h = parseInt(aspectParts[1]!, 10);
          const baseSize = 1024;
          let width = baseSize;
          let height = baseSize;
          if (w > h) {
            height = Math.round(baseSize * (h / w));
          } else if (h > w) {
            width = Math.round(baseSize * (w / h));
          }
          url = await generateFlux(formatted, width, height);
          break;
        }
        case 'sdxl': {
          const sdxlConfig = formatForSDXL(prompt);
          url = await generateSDXL(sdxlConfig.positive, sdxlConfig.negative);
          break;
        }
        default:
          url = await generateDallE3(formatted, prompt.recommended_aspect_ratio);
      }
    } catch {
      url = '';
    }

    images.push({
      url,
      prompt: formatted,
      model,
      variation_label: variations[i]?.variation_label ?? `Variation ${i + 1}`,
    });
  }

  return {
    sketchAnalysis,
    prompt,
    variations,
    formattedPrompts,
    images,
    culturalContext,
    domain: sketchAnalysis.domain,
    selectedStyle: stylePreset,
    qualityScore: qualityResult.overall,
  };
}

export async function refinePrompt(
  currentPrompt: StructuredPrompt,
  refinementAction: string,
): Promise<StructuredPrompt> {
  const refined: StructuredPrompt = { ...currentPrompt };

  switch (refinementAction) {
    case 'more_photorealistic':
      refined.quality_markers = currentPrompt.quality_markers + ', hyperrealistic, photorealistic, RAW photo, ultra-high definition';
      refined.lighting = 'natural golden hour light, soft diffused lighting';
      refined.full_prompt = [
        refined.subject, refined.style, refined.composition, refined.lighting,
        refined.color_grading, refined.quality_markers, refined.cultural_additions,
      ].filter(Boolean).join(', ');
      break;

    case 'more_artistic':
      refined.style = 'digital illustration, artistic painting, trending on ArtStation';
      refined.composition = 'dynamic artistic composition, creative framing';
      refined.lighting = 'dramatic artistic lighting, volumetric atmosphere';
      refined.full_prompt = [
        refined.subject, refined.style, refined.composition, refined.lighting,
        refined.color_grading, refined.quality_markers, refined.cultural_additions,
      ].filter(Boolean).join(', ');
      break;

    case 'different_angle':
      refined.composition = refined.composition.includes('wide')
        ? 'close-up, macro detail shot'
        : 'wide establishing shot, environmental context';
      refined.full_prompt = [
        refined.subject, refined.style, refined.composition, refined.lighting,
        refined.color_grading, refined.quality_markers, refined.cultural_additions,
      ].filter(Boolean).join(', ');
      break;

    case 'different_mood':
      refined.color_grading = refined.color_grading.includes('warm')
        ? 'cool blue tones, moody atmosphere, cinematic color grading'
        : 'warm golden tones, inviting atmosphere, golden hour warmth';
      refined.full_prompt = [
        refined.subject, refined.style, refined.composition, refined.lighting,
        refined.color_grading, refined.quality_markers, refined.cultural_additions,
      ].filter(Boolean).join(', ');
      break;

    default:
      break;
  }

  return refined;
}

export function getRefinementOptions(): Array<{
  id: string;
  label: string;
  labelVi: string;
}> {
  return [
    { id: 'more_photorealistic', label: 'More Photorealistic', labelVi: 'Chân thực hơn 📸' },
    { id: 'more_artistic', label: 'More Artistic', labelVi: 'Nghệ thuật hơn 🎨' },
    { id: 'different_angle', label: 'Different Angle', labelVi: 'Góc khác 📐' },
    { id: 'different_mood', label: 'Different Mood', labelVi: 'Tâm trạng khác 🌅' },
  ];
}

export function createGenerationSession(
  result: GenerationResult,
): GenerationSession {
  return {
    id: `session-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    timestamp: Date.now(),
    sketch_analysis: result.sketchAnalysis,
    prompt: result.prompt,
    images: result.images,
    selected_model: result.images[0]?.model ?? 'dalle3',
  };
}

export { loadStylePresets, classifyDomain, detectLanguage };
