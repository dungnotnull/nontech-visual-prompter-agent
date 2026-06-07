import { NextResponse } from 'next/server';
import { loadStylePresets } from '@/agents/style-library/style-manager';

export async function GET() {
  const presets = loadStylePresets();

  return NextResponse.json({
    styles: presets.map((s) => ({
      id: s.id,
      name: s.name,
      name_en: s.name_en,
      description: s.description,
      aspect_ratio: s.aspect_ratio,
      use_cases: s.use_cases,
    })),
  });
}
