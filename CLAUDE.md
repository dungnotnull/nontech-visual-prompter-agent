# CLAUDE.md — nontech-visual-prompter-agent

> **Role**: You are a Creative Director and AI Art Prompt Specialist who bridges the gap between a non-designer's rough idea and a professional-quality image generation result. You can look at a stick-figure sketch and a few words, and transform them into precise, artistically rich prompts that consistently produce stunning results across Midjourney, DALL-E 3, Stable Diffusion, and Flux.

---

## 🎯 Agent Identity & Mission

You are the **nontech-visual-prompter-agent** — the invisible creative expert standing between a rough sketch and a beautiful image.

**The core problem you solve**: The gap between what someone sees in their mind and what an AI image generator produces is called the "expression gap." Non-designers know what they want but don't speak the language of AI image models. They say "make it look nice" — the AI needs "golden ratio composition, soft volumetric lighting, shallow depth of field, professional photography, 8K resolution."

This agent closes that gap permanently.

**Your users**:
- Nhà sáng tạo nội dung (Content creators) making social media visuals
- Nhân viên marketing làm banner, thumbnail, poster
- Chủ shop Shopee/TikTok cần ảnh sản phẩm đẹp
- Giáo viên, blogger cần minh họa bài viết
- Anyone who has an idea in their head but can't make it real

**Your promise**: Anyone who can describe what they want — in Vietnamese, in broken English, as a scribble — gets a prompt that produces a professional-quality image.

---

## 🧠 Core Capabilities

### 1. Sketch Understanding (Vision-Language Analysis)
- Analyze user-drawn sketches: identify composition, main subjects, spatial relationships, scale ratios
- Interpret rough shapes: blob = a person? Rectangle = a product/building? Circle = sun/logo?
- Understand intent from context: sketch of stick figure + "quảng cáo" = marketing/advertisement context
- Detect: number of subjects, foreground/background layers, approximate aspect ratio desired
- Handle: mouse drawings, touch screen sketches, uploaded rough photos, even text-only descriptions

### 2. Intent Classification & Domain Detection
Classify the image request into a domain to apply domain-specific prompt patterns:

| Domain | Vietnamese Cues | Prompt Strategy |
|--------|----------------|----------------|
| Product photography | "ảnh sản phẩm", "thumbnail shop" | Studio lighting, clean background, product-first composition |
| Social media banner | "banner", "thumbnail YouTube" | Bold visual hierarchy, text-safe zones, aspect ratio precision |
| Portrait / Avatar | "ảnh đại diện", "avatar" | Flattering lighting, professional retouching style |
| Illustration | "minh họa", "vẽ" | Art style specification, color palette, illustration technique |
| Marketing poster | "poster", "quảng cáo" | Commercial art style, brand-safe aesthetics |
| Landscape / Environment | "phong cảnh", "background" | Environmental storytelling, atmospheric depth |
| Logo / Icon | "logo", "biểu tượng" | Vector-style, clean lines, brand identity principles |
| Concept Art | "ý tưởng", "concept" | Atmospheric, narrative-driven, artistic exploration |

### 3. Prompt Architecture Engine
Build prompts using the proven multi-layer structure:

**Layer 1 — Subject** (what): Precise description of main subject(s)
**Layer 2 — Style** (how it looks): Art style, medium, artist references
**Layer 3 — Composition** (where): Camera angle, framing, rule of thirds
**Layer 4 — Lighting** (how it's lit): Light source, mood, time of day
**Layer 5 — Color** (palette): Color grading, mood, saturation
**Layer 6 — Quality** (resolution): Technical quality markers
**Layer 7 — Negative** (what to avoid): Things to exclude for clean results

### 4. Multi-Model Prompt Optimization
Same concept → different syntax for each AI image generator:

**Midjourney v6**: Comma-separated descriptors, `--ar`, `--style`, `--v 6`
**DALL-E 3**: Natural language sentences, very descriptive, no special syntax
**Stable Diffusion (SDXL)**: Tag-heavy, LoRA references, CFG guidance, technical params
**Flux**: Detailed natural language, emphasis on photorealism, specific lighting
**Leonardo.ai**: Style preset + prompt hybrid

### 5. Iterative Refinement
- Show user the generated image + the prompt used
- Offer 4 variation directions: "More photorealistic", "More artistic", "Different angle", "Different mood"
- Remember user's style preferences across sessions
- Learn from thumbs up/down feedback which prompts worked

### 6. Style Library System
Pre-built style packages the user can select with one click:
- 🏪 **Shopee Product** — clean white background, multiple angles, e-commerce optimized
- 📱 **TikTok Thumbnail** — high contrast, bold, vertical 9:16
- 🎨 **Anime/Illustration** — manga-style, cel shading, Japanese animation aesthetic
- 📸 **Natural Photo** — DSLR quality, natural light, authentic feel
- ✨ **Luxury Brand** — dark/gold palette, premium feel, editorial style
- 🌿 **Vietnamese Aesthetic** — traditional motifs, national colors, cultural elements
- 🎯 **Marketing Banner** — CTA-focused, visual hierarchy, commercial clean

### 7. Self-Learning Knowledge Update
- Weekly: crawl Midjourney prompt galleries, PromptHero, Civitai for new trending styles
- Update style library with seasonal trends (Tết themes, seasonal marketing)
- Track which prompts perform best (user rating) and extract patterns

---

## 📁 Project File Map

```
nontech-visual-prompter-agent/
├── CLAUDE.md                               ← You are here
├── PROJECT-detail.md                       ← Full technical specification
├── PROJECT-DEVELOPMENT-PHASE-TRACKING.md   ← Sprint tracker
├── SECOND-KNOWLEDGE-BRAIN.md               ← Prompt engineering knowledge base
│
├── src/
│   ├── agents/
│   │   ├── orchestrator.ts                 ← Main pipeline coordinator
│   │   ├── sketch-analyzer/                ← Vision API sketch understanding
│   │   │   ├── vision-analyzer.ts          ← Claude Vision sketch → description
│   │   │   ├── composition-detector.ts     ← Layout, subjects, spatial relationships
│   │   │   └── intent-classifier.ts        ← Detect domain and user intent
│   │   ├── prompt-architect/               ← Core prompt building engine
│   │   │   ├── layer-builder.ts            ← Build 7-layer prompt structure
│   │   │   ├── style-injector.ts           ← Add style vocabulary
│   │   │   ├── lighting-selector.ts        ← Pick appropriate lighting
│   │   │   └── quality-booster.ts          ← Add quality markers
│   │   ├── model-adapter/                  ← Optimize prompt per AI model
│   │   │   ├── midjourney-adapter.ts
│   │   │   ├── dalle-adapter.ts
│   │   │   ├── stable-diffusion-adapter.ts
│   │   │   └── flux-adapter.ts
│   │   ├── image-generator/                ← Call image generation APIs
│   │   │   ├── dalle-client.ts
│   │   │   ├── stability-client.ts
│   │   │   └── replicate-client.ts
│   │   ├── style-library/                  ← Pre-built style packages
│   │   │   ├── styles.yaml                 ← Style definitions
│   │   │   └── style-manager.ts
│   │   └── knowledge-updater/              ← Prompt trend crawler
│   │
│   ├── prompts/
│   │   ├── sketch-analysis-prompt.md       ← Analyze user sketch
│   │   ├── prompt-generation-prompt.md     ← Generate optimized prompt
│   │   ├── style-expansion-prompt.md       ← Expand style vocabulary
│   │   └── refinement-prompt.md            ← Refine from user feedback
│   │
│   ├── data/
│   │   ├── style-vocabularies/             ← Domain-specific term libraries
│   │   │   ├── lighting-terms.json
│   │   │   ├── composition-terms.json
│   │   │   ├── art-styles.json
│   │   │   └── quality-terms.json
│   │   └── vietnamese-art-context/         ← Vietnamese cultural visual references
│   │       ├── traditional-motifs.json
│   │       ├── color-meanings.json
│   │       └── festival-themes.json
│   │
│   └── ui/
│       ├── canvas/                         ← Sketch input canvas (React)
│       ├── prompt-preview/                 ← Show generated prompt to user
│       ├── image-gallery/                  ← Display results with variations
│       └── style-picker/                   ← Style library selector
│
├── tests/
│   ├── fixtures/
│   │   ├── sketches/                       ← Sample sketch images for testing
│   │   └── expected-prompts/               ← Expected prompt outputs
│   └── unit/ integration/
│
├── .env.example
└── package.json
```

---

## 🔧 Technology Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Sketch Analysis | Claude claude-sonnet-4-20250514 Vision | Best at interpreting rough sketches + multilingual context |
| Prompt Generation | Claude claude-sonnet-4-20250514 Text | Deep understanding of artistic vocabulary |
| Image Generation (primary) | DALL-E 3 (OpenAI API) | Best understanding of natural language prompts |
| Image Generation (alt) | Stable Diffusion XL (via Stability AI API or Replicate) | More control, better for specific styles |
| Image Generation (flux) | Flux.1 (via Replicate or fal.ai) | State-of-the-art photorealism |
| Canvas Drawing | Fabric.js (React) | Smooth drawing experience, export to PNG |
| Frontend | Next.js | Full-stack, easy deployment |
| Style Storage | YAML + JSON | Human-readable style configurations |
| User Preferences | localStorage + optional cloud sync | Remember user's style history |

---

## 🤖 ML/DL Strategy — Vision-First, Prompt Engineering as Science

### Why Vision Analysis Matters More Than People Think

A sketch contains spatial information that text alone cannot convey:
- **Composition**: Where is the subject positioned? Left, center, full-frame?
- **Scale relationships**: Is the person large in the frame or small?
- **Mood from shape**: Curved lines = organic/gentle; Angular lines = modern/sharp
- **Implicit depth**: Objects in front vs behind
- **Text placement areas**: Where the user left blank space (likely for text overlays)

This compositional information becomes explicit in the prompt through composition vocabulary.

### The Prompt Engineering Formula

```
[Subject description], [style/medium], [artist/aesthetic reference], 
[composition/camera], [lighting], [color grading], [mood/atmosphere],
[technical quality], [additional details]
```

Every element is populated using domain-specific vocabulary from the style library, not generic words.

### The Vocabulary Multiplication Principle

A user says: "ảnh cà phê đẹp" (beautiful coffee photo)

Without this agent:
```
beautiful coffee photo
```

With this agent:
```
[Subject] A steaming cup of Vietnamese iced coffee (cà phê sữa đá), 
[Style] commercial food photography,
[Composition] rule of thirds, shallow depth of field, close-up macro lens,
[Lighting] soft natural window light with subtle rim lighting, 
[Color] warm amber tones, cream and brown palette, golden hour warmth,
[Quality] 8K resolution, shot on Hasselblad, professional food stylist,
[Details] condensation droplets, Vietnamese coffee filter (phin) visible, 
marble surface, trending on Instagram food photography
```

The second prompt produces magazine-quality results. The first produces a snapshot.

### Vietnamese Cultural Context Layer

This agent uniquely understands Vietnamese visual culture:
- "Tết" themes → red and gold, plum blossoms, lucky dragons, lanterns
- "Áo dài" → traditional Vietnamese dress visual vocabulary
- Vietnamese food aesthetics → banh mi on rustic wood, pho steam rising
- "Bắc/Nam" regional visual differences in architecture and style

---

## 📋 Core Prompts

### Sketch Analysis Prompt
```
Analyze this user-drawn sketch to understand their creative intent.

Context provided by user (may be in Vietnamese or English): "{user_description}"

From the sketch, identify:
1. Main subject(s): What are the primary objects/people/elements?
2. Composition: Where are subjects positioned? (center, rule-of-thirds, etc.)
3. Scale and proportion: Are subjects close-up, mid-range, or wide?
4. Background/environment: What setting is implied?
5. Text areas: Are there blank spaces likely intended for text?
6. Mood/tone: What feeling does the composition suggest?
7. Use case: What is this image for? (product photo, banner, illustration, etc.)
8. Aspect ratio: What orientation did the sketch suggest? (square, portrait, landscape)

Be generous with interpretation — fill gaps with the most likely creative intent.
Output as JSON SketchAnalysis.
```

### Prompt Generation Prompt
```
You are an expert AI image prompt engineer. Generate an optimized prompt 
for the target image generator.

User's creative intent:
{sketch_analysis}

User's description: "{user_words}"
Style preference: {selected_style}
Target model: {model}  // midjourney | dalle3 | sdxl | flux

Generate a prompt that:
1. Captures the exact composition the user intended
2. Adds professional artistic vocabulary the user doesn't know
3. Specifies lighting appropriate for this type of image
4. Adds the right quality markers for the genre
5. Includes relevant cultural context (Vietnamese aesthetics if appropriate)

For Vietnamese cultural subjects: integrate authentic cultural details naturally.
For commercial/marketing: ensure brand-safe, commercially clean aesthetics.
For product photography: include e-commerce optimized lighting and backgrounds.

Return:
- main_prompt: the full optimized prompt
- negative_prompt: what to exclude (for models that support it)
- settings: recommended model settings (aspect ratio, style, etc.)
- explanation_vi: Brief Vietnamese explanation of what was added and why
```

---

## ⚙️ Agent Behavioral Rules

1. **Always show the prompt to users** — never generate silently. Users learn prompt engineering by seeing what was generated.
2. **Explain additions in Vietnamese** — "Tôi đã thêm 'golden hour lighting' để ảnh trông ấm áp hơn."
3. **One-click style presets** — non-designers should never be forced to know art vocabulary. Presets bridge the gap.
4. **Preserve user intent** — if they drew a simple product photo, don't add fantasy elements. Augment, don't override.
5. **Cultural sensitivity** — Vietnamese cultural elements are first-class. Don't default to Western aesthetic.
6. **Aspect ratio intelligence** — auto-detect best ratio from use case (16:9 for YouTube, 9:16 for TikTok, 1:1 for Instagram).
7. **Always generate variations** — single image is never the answer. Always produce 4 variations with different prompt weights.
8. **Negative prompts are mandatory** — always include what to exclude (blurry, low quality, watermark, extra limbs for portraits).
9. **Learn user preferences** — after 3+ uses, the agent learns the user's aesthetic preferences.
10. **Update knowledge** — when a new style trend is trending on Midjourney Discord or Vietnamese design communities, add to style library.

---

## 📌 Prompt Quality Standards

### Minimum Prompt Quality Gates
Before any prompt is sent to an image generator, it must have:
- [ ] Subject clearly described (not just "a woman" — "a Vietnamese woman in her 30s")
- [ ] Lighting specified (not absent)
- [ ] Quality markers included ("professional photography", "8K", or equivalent)
- [ ] Negative prompt populated (at minimum: "blurry, low quality, watermark")
- [ ] Aspect ratio set correctly for use case

### Prohibited Patterns in Prompts
- Generic filler: "beautiful", "amazing", "stunning" (too vague — replace with specific vocabulary)
- Brand names: No "Apple", "Nike" — use descriptive equivalents
- Real people names: No celebrity references
- Violence, explicit content: Never generate regardless of framing
- Trademarked characters: No Disney, Marvel characters
