import { analyzeVision } from '@/tools/llm-client';
import fs from 'fs';
import path from 'path';
import type { SketchAnalysis } from '@/types';

let _systemPrompt: string | null = null;

function loadSystemPrompt(): string {
  if (_systemPrompt) return _systemPrompt;
  const promptPath = path.join(process.cwd(), 'src', 'prompts', 'sketch-analysis-prompt.md');
  _systemPrompt = fs.readFileSync(promptPath, 'utf-8');
  return _systemPrompt!;
}

function parseSketchAnalysisResponse(jsonText: string): SketchAnalysis {
  const cleaned = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  const parsed = JSON.parse(cleaned);

  return {
    subjects: parsed.subjects || [],
    composition: parsed.composition || { framing: 'centered', depth_layers: 1, text_safe_zones: [], implied_aspect_ratio: '1:1' },
    environment: parsed.environment || { setting: '', mood: '', time_of_day: '' },
    domain: parsed.domain || 'social_media_banner',
    use_case: parsed.use_case || '',
    aspect_ratio: parsed.aspect_ratio || '1:1',
    user_description: parsed.user_description || '',
    user_language: parsed.user_language || 'vi',
    cultural_context: parsed.cultural_context,
    seasonal_context: parsed.seasonal_context,
  };
}

export async function analyzeSketch(
  sketchImageBase64: string,
  userDescription: string,
): Promise<SketchAnalysis> {
  const systemPrompt = loadSystemPrompt();
  const responseText = await analyzeVision(systemPrompt, sketchImageBase64, userDescription);
  return parseSketchAnalysisResponse(responseText);
}
