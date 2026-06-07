import type { CompositionAnalysis, AspectRatio } from '@/types';

interface CompositionInput {
  subjects: Array<{ position: string; scale: string }>;
  sketchMetadata?: {
    width: number;
    height: number;
  };
}

export function detectComposition(input: CompositionInput): CompositionAnalysis {
  const { subjects, sketchMetadata } = input;

  const framing = inferFraming(subjects);
  const depthLayers = inferDepthLayers(subjects);
  const textSafeZones = detectTextSafeZones(subjects);
  const impliedAspectRatio = sketchMetadata
    ? inferAspectRatioFromDimensions(sketchMetadata.width, sketchMetadata.height)
    : '1:1';

  return {
    framing,
    depth_layers: depthLayers,
    text_safe_zones: textSafeZones,
    implied_aspect_ratio: impliedAspectRatio,
  };
}

function inferFraming(subjects: Array<{ position: string }>): CompositionAnalysis['framing'] {
  if (subjects.length === 0) return 'centered';

  const positions = subjects.map((s) => s.position);

  if (positions.every((p) => p === 'center')) return 'centered';
  if (positions.some((p) => p === 'left') && positions.some((p) => p === 'right')) return 'rule-of-thirds';
  if (positions.some((p) => p === 'left') || positions.some((p) => p === 'right')) return 'rule-of-thirds';
  if (positions.some((p) => p === 'top') && positions.some((p) => p === 'bottom')) return 'diagonal';

  return 'rule-of-thirds';
}

function inferDepthLayers(subjects: Array<{ scale: string }>): number {
  const scales = new Set(subjects.map((s) => s.scale));

  if (scales.has('close-up') && scales.has('medium') && scales.has('wide')) return 3;
  if (scales.size >= 2) return 2;

  return 1;
}

function detectTextSafeZones(
  subjects: Array<{ position: string }>,
): string[] {
  const occupiedPositions = new Set(subjects.map((s) => s.position));
  const allZones = ['top-third', 'bottom-third', 'left-third', 'right-third'];
  const safeZones = allZones.filter((zone) => {
    const mappedPosition = zoneToPosition(zone);
    return !occupiedPositions.has(mappedPosition);
  });

  if (safeZones.length === 0) return ['bottom-third'];
  return safeZones.slice(0, 2);
}

function zoneToPosition(zone: string): string {
  switch (zone) {
    case 'top-third': return 'top';
    case 'bottom-third': return 'bottom';
    case 'left-third': return 'left';
    case 'right-third': return 'right';
    default: return 'center';
  }
}

function inferAspectRatioFromDimensions(width: number, height: number): AspectRatio {
  const ratio = width / height;

  if (ratio >= 1.7 && ratio <= 1.8) return '16:9';
  if (ratio >= 0.55 && ratio <= 0.57) return '9:16';
  if (ratio >= 0.95 && ratio <= 1.05) return '1:1';
  if (ratio >= 1.3 && ratio <= 1.4) return '4:3';
  if (ratio >= 1.4 && ratio <= 1.6) return '3:2';

  return '1:1';
}
