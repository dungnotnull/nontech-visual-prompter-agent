export type ImageDomain =
  | 'product_photography'
  | 'social_media_banner'
  | 'youtube_thumbnail'
  | 'portrait_avatar'
  | 'illustration'
  | 'marketing_poster'
  | 'food_photography'
  | 'fashion'
  | 'landscape'
  | 'architecture'
  | 'concept_art';

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:2' | '4:5' | '2:3' | '3:4';

export type AIModel = 'dalle3' | 'midjourney' | 'sdxl' | 'flux';

export type UserLanguage = 'vi' | 'en' | 'mixed';

export interface Subject {
  description: string;
  position: 'center' | 'left' | 'right' | 'top' | 'bottom' | 'full-frame';
  scale: 'close-up' | 'medium' | 'wide' | 'establishing';
  prominence: 'primary' | 'secondary' | 'background';
}

export interface CompositionAnalysis {
  framing: 'rule-of-thirds' | 'centered' | 'diagonal' | 'asymmetric';
  depth_layers: number;
  text_safe_zones: string[];
  implied_aspect_ratio: AspectRatio;
}

export interface EnvironmentAnalysis {
  setting: string;
  mood: string;
  time_of_day: string;
}

export interface SketchAnalysis {
  subjects: Subject[];
  composition: CompositionAnalysis;
  environment: EnvironmentAnalysis;
  domain: ImageDomain;
  use_case: string;
  aspect_ratio: AspectRatio;
  user_description: string;
  user_language: UserLanguage;
  cultural_context?: 'vietnamese' | 'neutral';
  seasonal_context?: string;
}

export interface AddedTerm {
  term: string;
  reason_vi: string;
  category: 'lighting' | 'style' | 'quality' | 'composition' | 'cultural';
}

export interface ModelSettings {
  aspect_ratio: string;
  cfg_scale?: number;
  steps?: number;
  sampler?: string;
  stylize?: number;
}

export interface StructuredPrompt {
  subject: string;
  style: string;
  composition: string;
  lighting: string;
  color_grading: string;
  quality_markers: string;
  negative_prompt: string;
  cultural_additions?: string;
  full_prompt: string;
  explanation_vi: string;
  added_terms: AddedTerm[];
  recommended_aspect_ratio: AspectRatio;
  recommended_model_settings: ModelSettings;
  variation_label?: string;
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  model: AIModel;
  variation_label: string;
}

export interface GenerationSession {
  id: string;
  timestamp: number;
  sketch_analysis?: SketchAnalysis;
  prompt: StructuredPrompt;
  images: GeneratedImage[];
  feedback?: 'liked' | 'disliked';
  selected_model: AIModel;
}

export interface StylePreset {
  id: string;
  name: string;
  name_en: string;
  description: string;
  style: string;
  lighting: string;
  background: string;
  color_grading: string;
  quality: string[];
  aspect_ratio: AspectRatio;
  negative: string;
  use_cases: string[];
  cultural_additions?: string;
  special_instructions?: string;
  artist_references?: string;
}

export interface PromptFormula {
  style: string;
  lighting: string[];
  background: string[];
  quality: string[];
  composition: string[];
  negative: string;
  colorGrading?: string;
}

export type DomainPromptFormulas = Record<ImageDomain, PromptFormula>;

export interface CulturalContext {
  visual_elements: string[];
  color_palette: string;
  atmosphere: string;
  style_addition?: string;
  lighting?: string;
}
