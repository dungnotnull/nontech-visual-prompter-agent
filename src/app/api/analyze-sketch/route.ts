import { NextRequest, NextResponse } from 'next/server';
import { analyzeSketch } from '@/agents/sketch-analyzer/vision-analyzer';
import { detectComposition } from '@/agents/sketch-analyzer/composition-detector';
import { classifyDomainFromSketch, extractSketchStructure } from '@/agents/sketch-analyzer/intent-classifier';
import { classifyDomain } from '@/agents/intent-classifier';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      sketchImageBase64,
      userDescription,
      sketchWidth,
      sketchHeight,
    } = body;

    if (!sketchImageBase64) {
      return NextResponse.json(
        { error: 'sketchImageBase64 is required' },
        { status: 400 },
      );
    }

    if (typeof sketchImageBase64 === 'string' && sketchImageBase64.length > 2_000_000) {
      return NextResponse.json(
        { error: 'sketchImageBase64 is too large. Maximum 2MB base64 string.' },
        { status: 413 },
      );
    }

    const visionResult = await analyzeSketch(
      sketchImageBase64,
      userDescription || '',
    );

    const sketchStructure = extractSketchStructure(visionResult.subjects);
    const textDomain = userDescription
      ? classifyDomain(userDescription)
      : 'social_media_banner';
    const refinedDomain = classifyDomainFromSketch(textDomain, sketchStructure);

    const composition = detectComposition({
      subjects: visionResult.subjects.map((s) => ({
        position: s.position,
        scale: s.scale,
      })),
      sketchMetadata:
        sketchWidth && sketchHeight
          ? { width: sketchWidth, height: sketchHeight }
          : undefined,
    });

    return NextResponse.json({
      subjects: visionResult.subjects,
      composition: {
        framing: composition.framing,
        depth_layers: composition.depth_layers,
        text_safe_zones: composition.text_safe_zones,
        implied_aspect_ratio: composition.implied_aspect_ratio,
      },
      environment: visionResult.environment,
      domain: refinedDomain,
      use_case: visionResult.use_case || refinedDomain,
      aspect_ratio: composition.implied_aspect_ratio,
      cultural_context: visionResult.cultural_context,
      seasonal_context: visionResult.seasonal_context,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
