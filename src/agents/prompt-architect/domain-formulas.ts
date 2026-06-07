import type { DomainPromptFormulas } from '@/types';

export const DOMAIN_PROMPT_FORMULAS: DomainPromptFormulas = {
  product_photography: {
    style: 'commercial product photography, studio shot',
    lighting: [
      'soft box lighting',
      'even illumination',
      'no harsh shadows',
      'product-focused lighting',
      'subtle rim light',
    ],
    background: [
      'clean white background',
      'pure white seamless',
      'studio backdrop',
    ],
    quality: [
      '8K resolution',
      'shot on Hasselblad',
      'focus stacking',
      'professional product stylist',
      'e-commerce photography',
    ],
    composition: [
      'centered product',
      'rule of thirds',
      'product in sharp focus',
      'shallow depth of field',
      '45-degree angle',
    ],
    negative: 'blurry, cluttered background, shadows, reflections, watermark, low quality',
  },

  food_photography: {
    style: 'commercial food photography, editorial food styling',
    lighting: [
      'soft natural window light',
      'diffused overhead light',
      'golden hour warmth',
      'subtle side lighting',
    ],
    background: [
      'marble surface',
      'rustic wood table',
      'dark moody background',
      'linen napkin',
      'concrete surface',
    ],
    quality: [
      '8K',
      'macro photography',
      'Sony A7R IV',
      'food stylist',
      'shallow depth of field',
      'bokeh background',
    ],
    composition: [
      'rule of thirds',
      'hero shot',
      '45-degree angle',
      'top-down flat lay',
      'steam rising',
      'condensation visible',
    ],
    negative: 'overexposed, unappetizing, blurry, dirty surface, unwanted objects',
  },

  social_media_banner: {
    style: 'graphic design, social media art, digital illustration',
    lighting: [
      'bright vibrant lighting',
      'colorful gradients',
      'dynamic lighting',
    ],
    background: [
      'bold gradient background',
      'clean graphic backdrop',
    ],
    quality: [
      '4K',
      'sharp crisp edges',
      'professional graphic design',
      'social media optimized',
    ],
    composition: [
      'bold visual hierarchy',
      'text-safe zones',
      'eye-catching focal point',
      'high contrast',
      'dynamic composition',
    ],
    negative: 'blurry text, cluttered, low contrast, unprofessional',
  },

  youtube_thumbnail: {
    style: 'YouTube thumbnail design, bold graphic style',
    lighting: [
      'dramatic lighting',
      'high contrast',
      'vibrant colors',
    ],
    background: [
      'high contrast background',
      'bold graphic backdrop',
    ],
    quality: [
      '16:9 aspect ratio',
      'thumbnail optimized',
      'high CTR design',
      'bold typography space',
    ],
    composition: [
      'subject takes up 70% of frame',
      'high contrast background',
      'expressive subject',
      'text space on sides',
    ],
    negative: 'subtle, low contrast, boring, text in center',
  },

  portrait_avatar: {
    style: 'professional portrait photography, headshot',
    lighting: [
      'Rembrandt lighting',
      'softbox lighting',
      'natural window light',
      'catchlights in eyes',
    ],
    background: [
      'clean backdrop',
      'bokeh environmental background',
      'studio portrait background',
    ],
    quality: [
      '85mm lens portrait',
      'shallow depth of field',
      'skin retouched',
      'professional photographer',
      'studio quality',
    ],
    composition: [
      'face fills frame',
      'eyes at rule-of-thirds',
      'slight head turn',
      'bokeh background',
    ],
    negative: 'unflattering, harsh shadows, red-eye, blurry, distorted face',
  },

  illustration: {
    style: 'digital illustration, artistic artwork',
    lighting: [
      'dramatic artistic lighting',
      'characteristic highlights',
      'moody atmosphere',
    ],
    background: [
      'detailed background art',
      'artistic setting',
    ],
    quality: [
      'detailed illustration',
      'trending on ArtStation',
      'digital painting',
      'clean linework',
    ],
    composition: [
      'dynamic composition',
      'balanced character framing',
      'artistic focal point',
    ],
    negative: 'photorealistic, 3D render, low quality',
  },

  marketing_poster: {
    style: 'commercial art, poster design, advertising visual',
    lighting: [
      'dramatic commercial lighting',
      'premium studio lighting',
      'bold directional light',
    ],
    background: [
      'brand-safe aesthetic background',
      'campaign-ready backdrop',
    ],
    quality: [
      'commercial art',
      'brand photography',
      'advertising quality',
      'professional design',
      'clean crisp graphics',
    ],
    composition: [
      'bold visual hierarchy',
      'strong focal point',
      'text-safe zones for headline',
      'dramatic perspective',
    ],
    negative: 'amateur, cluttered, low contrast, off-brand',
  },

  landscape: {
    style: 'professional landscape photography, environmental photography',
    lighting: [
      'golden hour natural light',
      'blue hour atmospheric',
      'dramatic sky lighting',
    ],
    background: [
      'natural environment',
      'atmospheric depth',
    ],
    quality: [
      '8K resolution',
      'professional landscape photography',
      'sharp foreground to background',
      'atmospheric depth',
      'national geographic quality',
    ],
    composition: [
      'rule of thirds',
      'leading lines',
      'atmospheric depth',
      'wide establishing shot',
    ],
    negative: 'flat, dull sky, overexposed, blurry, unnatural colors',
  },

  fashion: {
    style: 'high fashion editorial photography',
    lighting: [
      'dramatic fashion lighting',
      'studio strobe',
      'beauty dish',
    ],
    background: [
      'studio backdrop',
      'editorial setting',
    ],
    quality: [
      'Vogue editorial quality',
      'high fashion photography',
      'luxury brand campaign',
      'magazine quality',
    ],
    composition: [
      'full body fashion shot',
      'dynamic model pose',
      'editorial framing',
    ],
    negative: 'casual, unposed, poor styling, low budget look',
  },

  architecture: {
    style: 'professional architectural photography',
    lighting: [
      'golden hour natural light',
      'even daylight',
      'twilight exterior lighting',
    ],
    background: [
      'urban context',
      'natural setting',
    ],
    quality: [
      'architectural photography',
      'sharp building details',
      'professional real estate photography',
      'perspective corrected',
    ],
    composition: [
      'symmetrical composition',
      'leading lines',
      'two-point perspective',
      'establishing shot',
    ],
    negative: 'distorted perspective, harsh shadows, clutter, blurry',
  },

  concept_art: {
    style: 'concept art, digital painting, fantasy illustration',
    lighting: [
      'atmospheric dramatic lighting',
      'volumetric light',
      'cinematic mood lighting',
    ],
    background: [
      'epic environment',
      'atmospheric world-building',
    ],
    quality: [
      'concept art',
      'trending on ArtStation',
      'professional digital painting',
      'atmospheric concept',
    ],
    composition: [
      'cinematic framing',
      'epic scale',
      'dynamic perspective',
    ],
    negative: 'photorealistic, mundane, boring composition',
  },
};
