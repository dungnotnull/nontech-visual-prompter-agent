# PROJECT-detail.md — nontech-visual-prompter-agent

**Full Technical Specification**
Version: 1.0.0 | Last Updated: 2025-06
Status: Pre-Development → Design Finalized

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Problem Statement — The Expression Gap](#2-problem-statement--the-expression-gap)
3. [Solution Architecture](#3-solution-architecture)
4. [Sketch Analysis Pipeline](#4-sketch-analysis-pipeline)
5. [Prompt Architecture Engine](#5-prompt-architecture-engine)
6. [Multi-Model Adapter System](#6-multi-model-adapter-system)
7. [Style Library System](#7-style-library-system)
8. [Vietnamese Cultural Context System](#8-vietnamese-cultural-context-system)
9. [Canvas UI Design](#9-canvas-ui-design)
10. [Image Generation & Variation System](#10-image-generation--variation-system)
11. [User Learning & Preference System](#11-user-learning--preference-system)
12. [Data Flow (E2E)](#12-data-flow-e2e)
13. [Self-Learning Knowledge System](#13-self-learning-knowledge-system)
14. [Performance Targets](#14-performance-targets)
15. [Risks & Mitigations](#15-risks--mitigations)
16. [Success Metrics](#16-success-metrics)

---

## 1. Project Overview

### 1.1 Name & Tagline
**nontech-visual-prompter-agent** — *"Trợ lý biến ý tưởng vẽ thô thành Prompt nghệ thuật"*
Scribble your idea. Get professional art. No design skills needed.

### 1.2 The Core Innovation

This isn't just a "prompt generator" — it's a **creative translation layer** that:
1. Understands visual composition from rough sketches (not just text)
2. Applies domain-specific prompt engineering formulas (product photo ≠ portrait ≠ banner)
3. Culturally contextualizes for Vietnamese users and use cases
4. Teaches users prompt engineering by showing them what was added

### 1.3 Target User Personas

**Persona 1: Shop chủ trên Shopee/TikTok (Small Business Owner)**
- Needs: Product photos, promotional banners
- Pain: Can't afford a photographer or designer
- How they use this: Photo product with phone + sketch desired background → professional product image

**Persona 2: Content Creator / KOL**
- Needs: YouTube thumbnails, Instagram posts, cover images
- Pain: Canva is limited; AI tools require knowing prompts
- How they use this: Sketch thumbnail layout + describe mood → ready-to-post visual

**Persona 3: Giáo viên / Blogger (Teacher/Blogger)**
- Needs: Article illustrations, educational visuals
- Pain: Stock images are generic; creating custom art is impossible
- How they use this: Describe concept in Vietnamese → culturally relevant illustration

**Persona 4: Marketing Staff (Non-designer)**
- Needs: Campaign visuals, event banners
- Pain: Waiting for design team; can't specify what they want
- How they use this: Sketch rough layout → professional campaign visual

---

## 2. Problem Statement — The Expression Gap

### 2.1 Why Current AI Tools Fail Non-Designers

```
User thinks: "Tôi muốn ảnh cà phê trông sang chảnh"
User types: "nice coffee photo"
AI generates: A mediocre snapshot of a coffee cup

What the AI needed: "A steaming cup of Vietnamese cà phê sữa đá,
commercial food photography, rule of thirds composition, soft window 
light with rim lighting, warm amber color grading, 8K resolution,
shot on Hasselblad, marble surface, condensation droplets"
```

The gap between "nice coffee photo" and the professional prompt is **prompt vocabulary** and **domain knowledge** that non-designers simply don't have — and shouldn't need.

### 2.2 The Sketch Dimension

Text descriptions lose spatial information:
- "A woman standing in front of a building" — where in the frame? What size?
- "Coffee cup on a table" — close-up or wide? At what angle?

A sketch, even a crude one, preserves:
- Composition (subject placement)
- Scale (large/small in frame)
- Depth (foreground/background)
- Aspect ratio (landscape vs portrait)
- Text areas (blank spaces)

This is why sketch input produces better prompts than text alone.

### 2.3 The Vietnamese Context Gap

Existing prompt generators are English-centric. Vietnamese users face:
- Documentation only in English
- No Vietnamese cultural aesthetic vocabulary
- Generic results that look "foreign" even for Vietnamese subjects
- No Tết, áo dài, or local food/architecture vocabulary

---

## 3. Solution Architecture

### 3.1 Pipeline Architecture

```
┌──────────────────────────────────────────────────────────────────────┐
│                      INPUT LAYER                                      │
│  Canvas sketch  │  Text description (VN/EN)  │  Style preset pick    │
│  Uploaded reference image  │  Voice input (future)                   │
└──────────────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────▼────────────────────────────────────────┐
│                    SKETCH ANALYZER                                    │
│  • Claude Vision: interpret composition, subjects, relationships     │
│  • CompositionDetector: spatial analysis, text areas, scale         │
│  • IntentClassifier: domain detection (product/banner/portrait)      │
│  Output: SketchAnalysis JSON                                         │
└─────────────────────────────┬────────────────────────────────────────┘
                              │
┌─────────────────────────────▼────────────────────────────────────────┐
│                  PROMPT ARCHITECT                                     │
│  Layer 1: Subject (from SketchAnalysis + user words)                │
│  Layer 2: Style (from style preset or domain default)               │
│  Layer 3: Composition (from sketch spatial analysis)                │
│  Layer 4: Lighting (domain-appropriate lighting formula)            │
│  Layer 5: Color (palette from style preset)                         │
│  Layer 6: Quality markers (from domain standard library)            │
│  Layer 7: Negative prompt (domain-specific exclusions)              │
│  Cultural Layer: Vietnamese context if detected                     │
│  Output: StructuredPrompt                                            │
└─────────────────────────────┬────────────────────────────────────────┘
                              │
┌─────────────────────────────▼────────────────────────────────────────┐
│               MODEL ADAPTER (target-specific optimization)           │
│  Midjourney  │  DALL-E 3  │  SDXL  │  Flux                          │
│  Output: Formatted prompt string + model parameters                 │
└─────────────────────────────┬────────────────────────────────────────┘
                              │
┌─────────────────────────────▼────────────────────────────────────────┐
│               IMAGE GENERATOR (parallel: 4 variations)              │
│  Variation 1: Base prompt                                            │
│  Variation 2: +1 style intensity                                     │
│  Variation 3: Different lighting mood                               │
│  Variation 4: Different composition angle                           │
│  Output: 4 generated images                                          │
└─────────────────────────────┬────────────────────────────────────────┘
                              │
┌─────────────────────────────▼────────────────────────────────────────┐
│               RESULT DISPLAY + REFINEMENT                            │
│  • Show images with prompt overlay (educational)                     │
│  • Vietnamese explanation of what was added                          │
│  • 4 refinement directions (buttons)                                │
│  • Download + copy prompt options                                    │
│  • Thumbs up/down for preference learning                            │
└──────────────────────────────────────────────────────────────────────┘
```

### 3.2 Core Data Structures

```typescript
interface SketchAnalysis {
  // What was drawn
  subjects: Subject[];
  composition: CompositionAnalysis;
  environment: EnvironmentAnalysis;
  
  // Intent interpretation
  domain: ImageDomain;
  use_case: string;           // "product photo for Shopee", "YouTube thumbnail"
  aspect_ratio: AspectRatio;
  
  // User's raw words
  user_description: string;
  user_language: 'vi' | 'en' | 'mixed';
  
  // Detected context
  cultural_context?: 'vietnamese' | 'neutral';
  seasonal_context?: string;  // "tet", "mid-autumn", "summer"
}

interface Subject {
  description: string;
  position: 'center' | 'left' | 'right' | 'top' | 'bottom' | 'full-frame';
  scale: 'close-up' | 'medium' | 'wide' | 'establishing';
  prominence: 'primary' | 'secondary' | 'background';
}

interface CompositionAnalysis {
  framing: 'rule-of-thirds' | 'centered' | 'diagonal' | 'asymmetric';
  depth_layers: number;        // 1 = flat, 3 = foreground/mid/back
  text_safe_zones: string[];   // ['bottom-third', 'left-side'] — where text goes
  implied_aspect_ratio: '1:1' | '16:9' | '9:16' | '4:3' | '3:2';
}

interface StructuredPrompt {
  // The 7 layers
  subject: string;
  style: string;
  composition: string;
  lighting: string;
  color_grading: string;
  quality_markers: string;
  negative_prompt: string;
  cultural_additions?: string;
  
  // Assembled
  full_prompt: string;
  
  // Educational
  explanation_vi: string;      // Vietnamese explanation of additions
  added_terms: AddedTerm[];    // What was added and why
  
  // Model settings
  recommended_aspect_ratio: string;
  recommended_model_settings: ModelSettings;
}

interface AddedTerm {
  term: string;
  reason_vi: string;           // "Để ánh sáng trông tự nhiên hơn"
  category: 'lighting' | 'style' | 'quality' | 'composition' | 'cultural';
}

type ImageDomain = 
  | 'product_photography'
  | 'social_media_banner'
  | 'youtube_thumbnail'
  | 'portrait_avatar'
  | 'illustration'
  | 'marketing_poster'
  | 'landscape'
  | 'food_photography'
  | 'fashion'
  | 'architecture'
  | 'concept_art';
```

---

## 4. Sketch Analysis Pipeline

### 4.1 Vision API Sketch Interpretation

```typescript
async function analyzeSketch(
  sketchImageBase64: string,
  userDescription: string
): Promise<SketchAnalysis> {
  
  const response = await anthropicClient.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    messages: [{
      role: "user",
      content: [
        {
          type: "image",
          source: { type: "base64", media_type: "image/png", data: sketchImageBase64 }
        },
        {
          type: "text",
          text: `Analyze this user-drawn sketch to understand their creative intent for AI image generation.

User's description: "${userDescription}"

From the sketch, identify:
1. Main subjects: What shapes/objects are drawn? What are they most likely representing?
2. Composition: Where are subjects positioned relative to the frame?
3. Scale: How large are subjects in the frame?
4. Background/environment: What setting is implied?
5. Blank/empty areas: Where did the user leave space? (likely for text)
6. Mood from line quality: Curved = soft/organic, Angular = modern/sharp
7. Use case: What is this image for based on sketch + description?
8. Aspect ratio: What did the sketch's proportions suggest?

Be generous and creative with interpretation.
If the sketch is very rough (just a few lines), fill in the most likely professional intent.

Output as JSON matching SketchAnalysis structure.`
        }
      ]
    }]
  });
  
  return parseSketchAnalysis(response.content[0].text);
}
```

### 4.2 Composition Analysis Examples

```
Sketch: Rectangle in center + small rectangle below
→ Interpreted as: Product shot, main product centered, 
  label/description text below. E-commerce layout.
→ Composition: "centered subject, text-safe zone at bottom third"

Sketch: Large human figure left + rectangle (phone/screen) right
→ Interpreted as: Person using device, testimonial or app demo
→ Composition: "split composition, human element left, product right"

Sketch: Circle in upper third + horizontal lines below
→ Interpreted as: Logo/badge at top, text content below
→ Composition: "logo placement upper center, headline text zone below"
```

### 4.3 Intent Classification Logic

```typescript
function classifyDomain(
  analysis: SketchAnalysis,
  userDescription: string
): ImageDomain {
  
  const descriptionLower = userDescription.toLowerCase();
  
  // Vietnamese keyword mapping
  const domainKeywords: Record<ImageDomain, string[]> = {
    product_photography: ['sản phẩm', 'shop', 'bán', 'thumbnail', 'product'],
    social_media_banner: ['banner', 'facebook', 'instagram', 'post', 'đăng'],
    youtube_thumbnail: ['youtube', 'thumbnail', 'video', 'channel'],
    portrait_avatar: ['ảnh đại diện', 'avatar', 'chân dung', 'portrait'],
    illustration: ['minh họa', 'vẽ', 'illustration', 'tranh'],
    marketing_poster: ['poster', 'quảng cáo', 'event', 'sự kiện'],
    food_photography: ['đồ ăn', 'món', 'food', 'nhà hàng', 'quán'],
    fashion: ['thời trang', 'áo', 'quần', 'fashion', 'mặc'],
    landscape: ['phong cảnh', 'landscape', 'thiên nhiên', 'background'],
    concept_art: ['concept', 'ý tưởng', 'fantasy', 'sci-fi'],
    architecture: ['kiến trúc', 'building', 'nhà', 'architecture'],
  };
  
  for (const [domain, keywords] of Object.entries(domainKeywords)) {
    if (keywords.some(kw => descriptionLower.includes(kw))) {
      return domain as ImageDomain;
    }
  }
  
  // Fallback: infer from sketch structure
  if (analysis.subjects.length === 1 && analysis.subjects[0].scale === 'close-up') {
    return 'product_photography';
  }
  
  return 'social_media_banner';  // Safe default for unclear intent
}
```

---

## 5. Prompt Architecture Engine

### 5.1 Domain-Specific Prompt Formulas

Each domain has optimized prompt patterns learned from thousands of successful images:

```typescript
const DOMAIN_PROMPT_FORMULAS: Record<ImageDomain, PromptFormula> = {
  
  product_photography: {
    style: "commercial product photography, studio shot",
    lighting: ["soft box lighting", "even illumination", "no harsh shadows",
               "product-focused lighting", "subtle rim light"],
    background: ["clean white background", "pure white seamless", "studio backdrop"],
    quality: ["8K resolution", "shot on Hasselblad", "focus stacking",
              "professional product stylist", "e-commerce photography"],
    composition: ["centered product", "rule of thirds", "product in sharp focus",
                  "shallow depth of field", "45-degree angle"],
    negative: "blurry, cluttered background, shadows, reflections, watermark, low quality",
  },
  
  food_photography: {
    style: "commercial food photography, editorial food styling",
    lighting: ["soft natural window light", "diffused overhead light", 
               "golden hour warmth", "subtle side lighting"],
    background: ["marble surface", "rustic wood table", "dark moody background",
                 "linen napkin", "concrete surface"],
    quality: ["8K", "macro photography", "Sony A7R IV", "food stylist",
              "shallow depth of field", "bokeh background"],
    composition: ["rule of thirds", "hero shot", "45-degree angle", "top-down flat lay",
                  "steam rising", "condensation visible"],
    negative: "overexposed, unappetizing, blurry, dirty surface, unwanted objects",
  },
  
  social_media_banner: {
    style: "graphic design, social media art, digital illustration",
    lighting: ["bright vibrant lighting", "colorful gradients", "dynamic lighting"],
    quality: ["4K", "sharp crisp edges", "professional graphic design",
              "social media optimized"],
    composition: ["bold visual hierarchy", "text-safe zones", "eye-catching focal point",
                  "high contrast", "dynamic composition"],
    negative: "blurry text, cluttered, low contrast, unprofessional",
  },
  
  youtube_thumbnail: {
    style: "YouTube thumbnail design, bold graphic style",
    lighting: ["dramatic lighting", "high contrast", "vibrant colors"],
    quality: ["16:9 aspect ratio", "thumbnail optimized", "high CTR design",
              "bold typography space"],
    composition: ["subject takes up 70% of frame", "high contrast background",
                  "expressive subject", "text space on sides"],
    negative: "subtle, low contrast, boring, text in center",
  },
  
  portrait_avatar: {
    style: "professional portrait photography, headshot",
    lighting: ["Rembrandt lighting", "softbox lighting", "natural window light",
               "catchlights in eyes"],
    quality: ["85mm lens portrait", "shallow depth of field", "skin retouched",
              "professional photographer", "studio quality"],
    composition: ["face fills frame", "eyes at rule-of-thirds", "slight head turn",
                  "bokeh background"],
    negative: "unflattering, harsh shadows, red-eye, blurry, distorted face",
  },
};
```

### 5.2 Lighting Vocabulary Library

```typescript
const LIGHTING_VOCABULARY = {
  
  // By mood
  warm_inviting: [
    "golden hour sunlight", "warm candlelight glow", "amber backlighting",
    "soft window light at dusk", "cozy studio lighting"
  ],
  
  professional_clean: [
    "soft box lighting", "ring light", "Rembrandt lighting", 
    "studio strobe", "even illumination"
  ],
  
  dramatic_cinematic: [
    "chiaroscuro lighting", "single point source", "silhouette lighting",
    "film noir lighting", "volumetric fog light"
  ],
  
  natural_outdoor: [
    "soft overcast daylight", "golden hour natural light", "blue hour",
    "dappled forest light", "open shade"
  ],
  
  product_showcase: [
    "diffused lightbox", "360-degree product lighting", "no-shadow lighting",
    "gradient background lighting", "beauty dish softbox"
  ],
};
```

### 5.3 Quality Marker Matrix

Different quality markers work better for different models and domains:

```typescript
const QUALITY_MARKERS = {
  
  // Photorealistic
  photorealistic: [
    "photorealistic", "8K resolution", "RAW photo",
    "shot on Sony A7R IV", "professional DSLR",
    "hyperrealistic", "sharp focus", "high detail"
  ],
  
  // Artistic / Illustration
  artistic: [
    "detailed illustration", "trending on ArtStation",
    "concept art", "digital painting", "Greg Rutkowski style",
    "Artgerm quality", "cinematic"
  ],
  
  // Commercial / Design
  commercial: [
    "commercial art", "brand photography", "advertising quality",
    "professional design", "clean crisp graphics"
  ],
  
  // Social Media
  social_media: [
    "social media optimized", "high CTR design", 
    "visually striking", "scroll-stopping"
  ],
};
```

### 5.4 The Full Prompt Assembly

```typescript
async function buildPrompt(
  analysis: SketchAnalysis,
  userWords: string,
  selectedStyle: StylePreset,
  targetModel: AIModel
): Promise<StructuredPrompt> {
  
  const formula = DOMAIN_PROMPT_FORMULAS[analysis.domain];
  const addedTerms: AddedTerm[] = [];
  
  // Layer 1: Subject (from sketch analysis + user words)
  const subject = buildSubjectLayer(analysis.subjects, userWords);
  
  // Layer 2: Style (from preset or domain default)
  const style = selectedStyle?.style ?? formula.style;
  addedTerms.push({ term: style, reason_vi: "Phong cách hình ảnh phù hợp với mục đích sử dụng", category: 'style' });
  
  // Layer 3: Composition (from sketch spatial analysis)
  const composition = buildCompositionLayer(analysis.composition);
  addedTerms.push({ term: composition, reason_vi: "Bố cục dựa trên cách bạn vẽ phác thảo", category: 'composition' });
  
  // Layer 4: Lighting (domain-appropriate)
  const lighting = selectLighting(analysis.domain, selectedStyle);
  addedTerms.push({ term: lighting, reason_vi: "Ánh sáng chuyên nghiệp cho thể loại ảnh này", category: 'lighting' });
  
  // Layer 5: Color (from style preset or domain default)
  const colorGrading = selectedStyle?.colorGrading ?? formula.colorGrading;
  
  // Layer 6: Quality markers
  const quality = selectQualityMarkers(analysis.domain, targetModel);
  addedTerms.push({ term: quality, reason_vi: "Từ khóa kỹ thuật giúp AI tạo ảnh chất lượng cao hơn", category: 'quality' });
  
  // Cultural layer
  const culturalAdditions = detectAndAddCulturalContext(userWords, analysis);
  if (culturalAdditions) {
    addedTerms.push({ term: culturalAdditions, reason_vi: "Chi tiết văn hóa Việt Nam để ảnh trông địa phương hơn", category: 'cultural' });
  }
  
  // Assemble
  const layers = [subject, style, composition, lighting, colorGrading, quality, culturalAdditions].filter(Boolean);
  const fullPrompt = layers.join(', ');
  
  // Generate Vietnamese explanation
  const explanationVi = await generateVietnameseExplanation(addedTerms, userWords);
  
  return {
    subject, style, composition, lighting,
    color_grading: colorGrading,
    quality_markers: quality,
    negative_prompt: formula.negative,
    cultural_additions: culturalAdditions,
    full_prompt: fullPrompt,
    explanation_vi: explanationVi,
    added_terms: addedTerms,
    recommended_aspect_ratio: mapDomainToAspectRatio(analysis.domain),
    recommended_model_settings: getModelSettings(targetModel, analysis),
  };
}
```

---

## 6. Multi-Model Adapter System

### 6.1 Model-Specific Prompt Syntax

**DALL-E 3 Adapter:**
```typescript
function formatForDallE3(prompt: StructuredPrompt): string {
  // DALL-E 3 prefers natural language sentences, NOT comma-separated tags
  // It handles very long prompts well
  
  return `Create a ${prompt.style}. ${prompt.subject}. 
The composition should be ${prompt.composition}, with ${prompt.lighting}. 
Use ${prompt.color_grading} color grading. 
The image should have ${prompt.quality_markers} quality.
${prompt.cultural_additions ? prompt.cultural_additions + '.' : ''}`;
}
```

**Midjourney v6 Adapter:**
```typescript
function formatForMidjourney(
  prompt: StructuredPrompt,
  aspectRatio: string,
  styleStrength: number = 100
): string {
  // Midjourney: comma-separated, specific syntax, parameters at end
  
  const corePrompt = [
    prompt.subject,
    prompt.style,
    prompt.composition,
    prompt.lighting,
    prompt.color_grading,
    prompt.quality_markers,
  ].filter(Boolean).join(', ');
  
  // Midjourney parameters
  const params = [
    `--ar ${aspectRatio}`,
    `--v 6`,
    `--style raw`,
    styleStrength !== 100 ? `--stylize ${styleStrength}` : '',
  ].filter(Boolean).join(' ');
  
  return `${corePrompt} ${params}`;
}
```

**Stable Diffusion SDXL Adapter:**
```typescript
function formatForSDXL(prompt: StructuredPrompt): SDXLConfig {
  // SDXL: positive + negative prompt, specific quality boosters
  
  const positivePrompt = [
    prompt.subject,
    prompt.style,
    prompt.composition,
    prompt.lighting,
    prompt.color_grading,
    // SDXL-specific quality boosters:
    "masterpiece", "best quality", "extremely detailed",
    prompt.quality_markers,
  ].join(', ');
  
  const negativePrompt = [
    prompt.negative_prompt,
    // SDXL universal negative prompt additions:
    "nsfw", "worst quality", "low quality", "normal quality",
    "jpeg artifacts", "signature", "watermark", "username",
    "ugly", "poorly drawn", "bad anatomy",
  ].join(', ');
  
  return {
    positive: positivePrompt,
    negative: negativePrompt,
    cfg_scale: 7.5,      // Good default
    steps: 30,
    sampler: "DPM++ 2M Karras",
  };
}
```

**Flux Adapter:**
```typescript
function formatForFlux(prompt: StructuredPrompt): string {
  // Flux.1: detailed natural language, excels at photorealism
  // Very similar to DALL-E 3 but can handle more specific technical details
  
  return `${prompt.subject}, captured in ${prompt.style}.
Lighting: ${prompt.lighting}.
Composition: ${prompt.composition}.
Color treatment: ${prompt.color_grading}.
Technical quality: ${prompt.quality_markers}.
${prompt.cultural_additions || ''}`.trim();
}
```

---

## 7. Style Library System

### 7.1 Complete Style Preset Definitions

```yaml
# src/data/styles.yaml

styles:
  - id: shopee_product
    name: "📦 Ảnh sản phẩm Shopee"
    name_en: "E-commerce Product"
    description: "Ảnh sản phẩm trắng sạch, chuyên nghiệp"
    preview_image: "/previews/shopee_product.jpg"
    
    style: "commercial product photography, e-commerce style"
    lighting: "soft box lighting, even illumination, no shadows"
    background: "clean white seamless background"
    color_grading: "neutral whites, accurate product colors"
    quality: ["8K", "sharp product focus", "studio photography"]
    aspect_ratio: "1:1"  # Shopee square
    negative: "shadows, reflections, cluttered background, dirty, scratched"
    
    use_cases: ["shopee", "lazada", "product listing"]

  - id: tiktok_thumbnail
    name: "🎬 Thumbnail TikTok/Reels"
    name_en: "TikTok Thumbnail"
    description: "Hình dọc 9:16 nổi bật, bắt mắt"
    
    style: "bold social media graphic, high contrast"
    lighting: "dramatic lighting, vibrant colors"
    color_grading: "high saturation, punchy colors, bold contrast"
    quality: ["4K", "social media optimized", "eye-catching"]
    aspect_ratio: "9:16"
    negative: "boring, low contrast, subtle"
    
  - id: youtube_thumbnail
    name: "▶️ Thumbnail YouTube"
    name_en: "YouTube Thumbnail"
    
    style: "YouTube thumbnail design, bold graphic"
    lighting: "dramatic, high contrast with subject"
    color_grading: "vibrant, high contrast, warm tones"
    quality: ["1280x720", "16:9", "high CTR design"]
    aspect_ratio: "16:9"
    special_instructions: "Leave right third clear for title text overlay"
    negative: "dull, low contrast, too many elements"

  - id: anime_illustration
    name: "🎨 Anime / Manga"
    
    style: "anime art style, manga illustration, cel shading"
    lighting: "anime-style dramatic lighting, characteristic highlights"
    color_grading: "vibrant saturated anime colors, clean flat tones"
    quality: ["detailed anime illustration", "clean linework", "professional anime key visual"]
    aspect_ratio: "2:3"
    artist_references: "Makoto Shinkai backgrounds, Ilya Kuvshinov character style"
    negative: "realistic, photographic, 3D render"

  - id: natural_photo
    name: "📸 Ảnh chụp tự nhiên"
    name_en: "Natural Photo"
    
    style: "lifestyle photography, authentic documentary"
    lighting: "natural light, golden hour, soft overcast daylight"
    color_grading: "film-inspired color grading, warm natural tones, slight fade"
    quality: ["DSLR quality", "35mm film grain", "authentic feel"]
    aspect_ratio: "3:2"
    negative: "over-edited, HDR, overly posed, studio lighting"

  - id: luxury_brand
    name: "✨ Phong cách cao cấp"
    name_en: "Luxury Brand"
    
    style: "luxury brand editorial photography, high fashion"
    lighting: "dramatic moody lighting, controlled studio light"
    color_grading: "dark and moody, deep shadows, gold accents, desaturated with gold pop"
    quality: ["ultra-high-end fashion magazine", "Vogue editorial", "luxury brand campaign"]
    aspect_ratio: "2:3"
    negative: "casual, cheap-looking, bright cheerful colors"

  - id: vietnam_aesthetic
    name: "🇻🇳 Phong cách Việt Nam"
    name_en: "Vietnamese Aesthetic"
    
    style: "Vietnamese traditional aesthetic, contemporary Vietnam style"
    color_grading: "warm gold and red tones, rich earthy Vietnamese palette"
    cultural_additions: "Vietnamese traditional motifs, lotus patterns, lacquerware aesthetics"
    quality: ["cultural authenticity", "artisan craft quality"]
    special_considerations: "Integrate Vietnamese cultural elements naturally"

  - id: food_photography
    name: "🍜 Ảnh đồ ăn"
    name_en: "Food Photography"
    
    style: "commercial food photography, editorial food styling"
    lighting: "soft window light, golden hour warmth, diffused overhead"
    background: "rustic wood, marble surface, dark moody table"
    color_grading: "warm appetizing tones, rich saturated food colors"
    quality: ["macro photography", "food stylist", "restaurant-quality", "condensation visible"]
    aspect_ratio: "1:1"
    negative: "unappetizing, cold colors, overlit, greasy-looking"
```

---

## 8. Vietnamese Cultural Context System

### 8.1 Cultural Keyword Detection

```typescript
const VIETNAMESE_CULTURAL_TRIGGERS: Record<string, CulturalContext> = {
  
  // Tết Nguyên Đán (Lunar New Year)
  'tết': {
    visual_elements: ["red lanterns", "plum blossoms (hoa mai)", "peach blossoms (hoa đào)",
                     "lucky coins", "dragon decorations", "traditional Vietnamese house"],
    color_palette: "red and gold, auspicious colors",
    atmosphere: "festive Vietnamese Lunar New Year atmosphere",
  },
  
  // Trung Thu (Mid-Autumn Festival)
  'trung thu': {
    visual_elements: ["colorful lanterns", "mooncakes", "lion dance", "full moon"],
    color_palette: "warm orange and yellow, lantern glow",
    atmosphere: "mid-autumn festival atmosphere, children with lanterns",
  },
  
  // Traditional clothing
  'áo dài': {
    visual_elements: ["traditional Vietnamese áo dài dress", "flowing silk fabric",
                     "mandarin collar", "Vietnamese traditional aesthetics"],
    style_addition: "traditional Vietnamese fashion photography",
  },
  
  // Vietnamese food
  'phở': {
    visual_elements: ["steaming pho bowl", "rice noodles", "beef slices",
                     "fresh herbs", "Vietnamese restaurant setting"],
    style_addition: "authentic Vietnamese food photography",
    lighting: "warm steam rising, soft natural light",
  },
  'bánh mì': {
    visual_elements: ["Vietnamese baguette sandwich", "colorful fillings",
                     "street food setting", "rustic Vietnamese bakery"],
  },
  'cà phê': {
    visual_elements: ["Vietnamese coffee (cà phê sữa đá)", "ca phe phin filter",
                     "condensation on glass", "Vietnamese cafe setting"],
    color_palette: "warm amber and cream coffee tones",
  },
  
  // Locations
  'hội an': {
    visual_elements: ["yellow-painted ancient town buildings", "colorful silk lanterns",
                     "Thu Bon river", "Japanese covered bridge"],
    color_palette: "warm yellow architecture, colorful lanterns",
    atmosphere: "magical ancient town atmosphere, UNESCO heritage site",
  },
  'hạ long': {
    visual_elements: ["limestone karst peaks rising from emerald water",
                     "traditional wooden junk boat", "misty morning atmosphere"],
    atmosphere: "UNESCO World Heritage Site, dramatic limestone landscape",
  },
};
```

### 8.2 Cultural Context Injection

```typescript
function injectVietnameseCulturalContext(
  prompt: StructuredPrompt,
  userDescription: string
): string | null {
  
  const descLower = userDescription.toLowerCase();
  
  for (const [trigger, context] of Object.entries(VIETNAMESE_CULTURAL_TRIGGERS)) {
    if (descLower.includes(trigger)) {
      const additions = [];
      
      if (context.visual_elements) {
        additions.push(context.visual_elements.slice(0, 3).join(', '));
      }
      if (context.atmosphere) {
        additions.push(context.atmosphere);
      }
      if (context.style_addition) {
        additions.push(context.style_addition);
      }
      
      return additions.join(', ');
    }
  }
  
  return null;
}
```

---

## 9. Canvas UI Design

### 9.1 Sketch Canvas Component

The canvas is the primary input method — must be simple and satisfying:

```tsx
// React component using Fabric.js
const SketchCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<fabric.Canvas>();
  
  // Tool options: pen, eraser, shape tools
  const [activeTool, setActiveTool] = useState<'pen' | 'eraser' | 'rect' | 'ellipse'>('pen');
  const [strokeColor, setStrokeColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(3);
  
  return (
    <div className="canvas-container">
      {/* Toolbar: simple, icon-based */}
      <CanvasToolbar 
        activeTool={activeTool} 
        onToolChange={setActiveTool}
        onClear={() => fabricCanvas?.clear()}
        onUndo={handleUndo}
      />
      
      {/* The canvas */}
      <canvas 
        ref={canvasRef}
        width={800}
        height={600}
        className="sketch-canvas"
      />
      
      {/* Helper overlay: faint grid lines, rule-of-thirds guides */}
      <CompositionGuideOverlay showRuleOfThirds={true} />
      
      {/* Below canvas: text input */}
      <TextDescriptionInput 
        placeholder="Mô tả thêm bằng vài chữ... (VD: 'quảng cáo nước uống mùa hè')"
        language="vi"
      />
      
      {/* Style picker */}
      <StylePresetPicker presets={STYLE_PRESETS} onSelect={setSelectedStyle} />
      
      {/* Generate button */}
      <GenerateButton onGenerate={handleGenerate} isLoading={isGenerating} />
    </div>
  );
};
```

### 9.2 The Result Display

```tsx
const ResultDisplay: React.FC<{ prompt: StructuredPrompt; images: GeneratedImage[] }> = ({
  prompt, images
}) => {
  return (
    <div className="result-container">
      
      {/* 4 generated images in 2x2 grid */}
      <ImageGrid images={images} onSelect={setSelectedImage} />
      
      {/* Educational prompt reveal */}
      <PromptReveal 
        prompt={prompt}
        addedTerms={prompt.added_terms}
        explanationVi={prompt.explanation_vi}
      />
      
      {/* Refinement directions */}
      <RefinementOptions options={[
        { label: "Chân thực hơn 📸", action: 'more_photorealistic' },
        { label: "Nghệ thuật hơn 🎨", action: 'more_artistic' },
        { label: "Góc khác 📐", action: 'different_angle' },
        { label: "Tâm trạng khác 🌅", action: 'different_mood' },
      ]} />
      
      {/* Actions */}
      <div className="actions">
        <DownloadButton image={selectedImage} />
        <CopyPromptButton prompt={prompt.full_prompt} />
        <ShareButton />
        <FeedbackButtons onLike={handleLike} onDislike={handleDislike} />
      </div>
    </div>
  );
};
```

### 9.3 The Prompt Education Panel

The most important UI element for user learning:

```tsx
const PromptReveal: React.FC<{ prompt: StructuredPrompt }> = ({ prompt }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <div className="prompt-reveal">
      <div className="your-words">
        <span className="label">Bạn nói:</span>
        <span className="content">{prompt.original_user_description}</span>
      </div>
      
      <div className="arrow">→</div>
      
      <div className="ai-prompt">
        <span className="label">AI hiểu:</span>
        <div className="prompt-with-highlights">
          {/* Highlight each added term in different colors */}
          {renderHighlightedPrompt(prompt.full_prompt, prompt.added_terms)}
        </div>
      </div>
      
      <button onClick={() => setIsExpanded(!isExpanded)}>
        {isExpanded ? 'Thu gọn' : 'Xem tôi đã thêm gì ▼'}
      </button>
      
      {isExpanded && (
        <div className="additions-explanation">
          {prompt.added_terms.map(term => (
            <div key={term.term} className="term-explanation">
              <span className="term">"{term.term}"</span>
              <span className="reason">{term.reason_vi}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
```

---

## 10. Image Generation & Variation System

### 10.1 4-Variation Strategy

```typescript
async function generate4Variations(
  basePrompt: StructuredPrompt,
  targetModel: AIModel
): Promise<GeneratedImage[]> {
  
  const variations = [
    // Variation 1: Base prompt
    { ...basePrompt, variation_note: "Phiên bản gốc" },
    
    // Variation 2: Slightly more photorealistic
    {
      ...basePrompt,
      quality_markers: basePrompt.quality_markers + ", hyperrealistic, photorealistic",
      variation_note: "Chân thực hơn"
    },
    
    // Variation 3: Different lighting mood
    {
      ...basePrompt,
      lighting: alternateLighting(basePrompt.lighting, basePrompt.domain),
      variation_note: "Ánh sáng khác"
    },
    
    // Variation 4: Wider composition
    {
      ...basePrompt,
      composition: alternateComposition(basePrompt.composition),
      variation_note: "Góc khác"
    },
  ];
  
  // Generate all 4 in parallel
  const results = await Promise.all(
    variations.map(v => generateSingleImage(v, targetModel))
  );
  
  return results.map((img, i) => ({
    ...img,
    variation_label: variations[i].variation_note,
  }));
}
```

### 10.2 Image Generation Client Selection

```typescript
async function generateSingleImage(
  prompt: StructuredPrompt,
  model: AIModel
): Promise<GeneratedImage> {
  
  switch (model) {
    case 'dalle3': {
      const formatted = formatForDallE3(prompt);
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: formatted,
        size: mapAspectRatioToDallESize(prompt.recommended_aspect_ratio),
        quality: "hd",
        n: 1,
      });
      return { url: response.data[0].url!, prompt: formatted, model: 'dalle3' };
    }
    
    case 'flux': {
      const formatted = formatForFlux(prompt);
      const output = await replicate.run("black-forest-labs/flux-1.1-pro", {
        input: {
          prompt: formatted,
          width: 1024,
          height: 1024,
          output_format: "webp",
        }
      });
      return { url: output as string, prompt: formatted, model: 'flux' };
    }
    
    case 'sdxl': {
      const config = formatForSDXL(prompt);
      // ... Stability AI or Replicate SDXL
    }
  }
}
```

---

## 11. User Learning & Preference System

### 11.1 Preference Tracking

```typescript
interface UserPreferences {
  preferred_styles: StylePreset[];       // Most used styles
  preferred_model: AIModel;
  aesthetic_profile: {
    realism_preference: number;          // 0-1 (0=artistic, 1=photorealistic)
    color_vibrancy: number;              // 0-1 (0=muted, 1=vibrant)
    style_diversity: 'experimental' | 'consistent';
  };
  history: GenerationSession[];
  feedback_given: FeedbackRecord[];
}

// After 3+ uses, the agent learns:
function detectUserAesthetic(history: GenerationSession[]): AestheticProfile {
  const likedSessions = history.filter(s => s.feedback === 'liked');
  
  // Extract common patterns from liked results
  const preferredLighting = mostCommon(likedSessions.map(s => s.prompt.lighting));
  const preferredColors = mostCommon(likedSessions.map(s => s.prompt.color_grading));
  
  return {
    preferred_lighting: preferredLighting,
    preferred_color_style: preferredColors,
    // ... etc
  };
}
```

---

## 12. Data Flow (E2E)

### 12.1 Complete Generation Flow

```
User draws rough sketch of product on white background + types "cà phê sữa đá Shopee"
  ↓
Sketch exported as PNG from canvas
  ↓ (Vision API: ~3s)
SketchAnalysis: {
  subjects: [{ description: "coffee glass", position: "center", scale: "close-up" }],
  domain: "product_photography",
  aspect_ratio: "1:1",
  composition: "centered subject"
}
  ↓ (Intent Classification: ~100ms)
Domain: "product_photography"
Style preset applied: "📦 Ảnh sản phẩm Shopee"
Cultural context detected: "cà phê" → Vietnamese coffee visual vocabulary
  ↓ (Prompt Architecture: ~5s LLM call)
StructuredPrompt: {
  subject: "Vietnamese iced coffee (cà phê sữa đá), tall glass with condensation",
  style: "commercial food photography, e-commerce style",
  composition: "centered product, rule of thirds, 45-degree angle",
  lighting: "soft diffused lightbox, no shadows, even illumination",
  color: "warm amber coffee tones, cream and brown palette",
  quality: "8K, sharp product focus, studio photography, ca phe phin filter visible",
  cultural: "Vietnamese coffee culture aesthetics, condensation droplets",
  negative: "shadows, cluttered background, dirty surface, watermark",
  explanation_vi: "Tôi đã thêm: ánh sáng studio chuyên nghiệp, chi tiết về ca phê sữa đá Việt Nam, và từ khóa chất lượng cao để ảnh trông đẹp hơn"
}
  ↓ (Format for DALL-E 3: ~100ms)
  ↓ (Generate 4 variations: ~15-30s parallel)
4 images returned:
  - Variation 1: Base (centered coffee, studio lighting)
  - Variation 2: More photorealistic
  - Variation 3: Different lighting (golden hour warmth)
  - Variation 4: Wider shot with context
  ↓
User sees: 4 product photos + educational prompt breakdown + refinement options
Total time: ~25 seconds
```

---

## 13. Self-Learning Knowledge System

### 13.1 Knowledge Sources

| Source | Content | Update |
|--------|---------|--------|
| Midjourney Discord #prompts-and-results | Trending style keywords | Weekly |
| PromptHero.com | Best-performing prompt patterns | Weekly |
| Vietnamese design communities (Facebook groups) | Local aesthetic trends | Weekly |
| User feedback data | Which prompts → liked results | Continuous |
| Civitai model descriptions | New SD model capabilities | On release |

---

## 14. Performance Targets

| Metric | Target |
|--------|--------|
| Sketch analysis (Vision API) | < 5 seconds |
| Prompt generation (LLM) | < 8 seconds |
| Image generation (DALL-E 3) | < 20 seconds per image |
| 4-variation parallel generation | < 30 seconds total |
| Total from sketch to result | < 45 seconds |
| User satisfaction: "images match my intent" | ≥ 4/5 |
| Non-designer success rate (first try) | ≥ 70% |

---

## 15. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Vision misinterprets rough sketch | Medium | Multiple interpretation attempts + show user what was understood |
| Prompt too generic despite additions | High | Domain-specific formulas with rich vocabulary |
| Image generation API costs | Medium | Cache common prompts; offer free tier with limited generations |
| Cultural elements applied incorrectly | Medium | User can toggle cultural additions on/off |
| Content policy violations | High | Pre-check prompts against content filters |
| Slow generation kills UX | High | Show progress indicators; skeleton loading; pre-generate variations |

---

## 16. Success Metrics

- [ ] Non-designer (no AI experience) produces usable image in < 2 minutes, first try
- [ ] User says "this matches what I had in mind" ≥ 4/5 after 4 generations
- [ ] Generated prompts are 5× more detailed than user's original description
- [ ] Vietnamese cultural images look authentically Vietnamese (not generic Asian)
- [ ] 70%+ of users use style presets (validates that preset system is helpful)

---

*End of PROJECT-detail.md*
