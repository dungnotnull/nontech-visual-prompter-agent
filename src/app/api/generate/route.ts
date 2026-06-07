import { NextRequest, NextResponse } from 'next/server';
import { runPipeline } from '@/agents/orchestrator';
import type { AIModel } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userText,
      stylePresetId,
      targetModel,
      sketchImageBase64,
      sketchWidth,
      sketchHeight,
    } = body;

    if (!userText || typeof userText !== 'string' || userText.trim().length === 0) {
      return NextResponse.json(
        { error: 'userText is required and must be a non-empty string' },
        { status: 400 },
      );
    }

    if (userText.length > 1000) {
      return NextResponse.json(
        { error: 'userText must be under 1000 characters' },
        { status: 400 },
      );
    }

    if (sketchImageBase64 && typeof sketchImageBase64 === 'string' && sketchImageBase64.length > 2_000_000) {
      return NextResponse.json(
        { error: 'sketchImageBase64 is too large. Maximum 2MB base64 string.' },
        { status: 413 },
      );
    }

    if (targetModel && !['dalle3', 'flux', 'sdxl', 'midjourney'].includes(targetModel)) {
      return NextResponse.json(
        { error: 'targetModel must be one of: dalle3, flux, sdxl, midjourney' },
        { status: 400 },
      );
    }

    const result = await runPipeline({
      userText: userText.trim(),
      stylePresetId: stylePresetId || undefined,
      targetModel: (targetModel as AIModel) || 'dalle3',
      sketchImageBase64,
      sketchWidth,
      sketchHeight,
    });

    return NextResponse.json({
      domain: result.domain,
      qualityScore: result.qualityScore,
      prompt: {
        full_prompt: result.prompt.full_prompt,
        subject: result.prompt.subject,
        style: result.prompt.style,
        composition: result.prompt.composition,
        lighting: result.prompt.lighting,
        color_grading: result.prompt.color_grading,
        quality_markers: result.prompt.quality_markers,
        negative_prompt: result.prompt.negative_prompt,
        cultural_additions: result.prompt.cultural_additions,
        explanation_vi: result.prompt.explanation_vi,
        added_terms: result.prompt.added_terms,
        recommended_aspect_ratio: result.prompt.recommended_aspect_ratio,
      },
      variations: result.variations.map((v) => ({
        label: v.variation_label,
        full_prompt: v.full_prompt,
        lighting: v.lighting,
        quality_markers: v.quality_markers,
        composition: v.composition,
      })),
      formattedPrompts: result.formattedPrompts,
      images: result.images,
      culturalContext: result.culturalContext,
      selectedStyle: {
        id: result.selectedStyle.id,
        name: result.selectedStyle.name,
        name_en: result.selectedStyle.name_en,
        aspect_ratio: result.selectedStyle.aspect_ratio,
      },
      sketchAnalysis: result.sketchAnalysis
        ? {
            domain: result.sketchAnalysis.domain,
            use_case: result.sketchAnalysis.use_case,
            aspect_ratio: result.sketchAnalysis.aspect_ratio,
            composition: result.sketchAnalysis.composition,
            cultural_context: result.sketchAnalysis.cultural_context,
          }
        : null,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
