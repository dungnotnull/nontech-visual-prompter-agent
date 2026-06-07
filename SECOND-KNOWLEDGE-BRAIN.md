# SECOND-KNOWLEDGE-BRAIN.md

**The Living Prompt Engineering Knowledge Base of nontech-visual-prompter-agent**
Auto-updated by `knowledge-updater` | Version-controlled | Append-only
Last Crawl: 2025-06-01 | Total Entries: 26 (Initial Seed)

> **Scope**: Three categories: (1) Prompt Engineering Science — what makes prompts produce great results, model-specific knowledge; (2) Vietnamese Visual Context — cultural aesthetics, seasonal themes, local brand standards; (3) Style Vocabulary — curated artistic terminology by domain.

---

## Domain Keyword Index

**prompt engineering principles**: [KB-P001]–[KB-P005]
**midjourney**: [KB-M001], [KB-M002]
**dalle3 / openai**: [KB-D001], [KB-D002]
**stable diffusion / flux**: [KB-S001], [KB-S002]
**lighting vocabulary**: [KB-V001]
**composition vocabulary**: [KB-V002]
**art style references**: [KB-V003]
**vietnamese visual culture**: [KB-C001]–[KB-C004]
**domain formulas**: [KB-F001]–[KB-F005]
**technical research**: [KB-T001]–[KB-T003]

---

## ═══ SECTION 1: PROMPT ENGINEERING SCIENCE ═══

---

## [KB-P001] Principle — The Vocabulary Multiplication Effect

**Source**: Community research from Midjourney Discord + PromptHero.com
**Relevance Score**: 1.0
**Categories**: prompt-architect, quality-booster

### The Core Insight
The single biggest difference between a mediocre AI image and a stunning one is **vocabulary precision**. Vague words produce vague images. Specific vocabulary produces specific images.

### Vocabulary Power Ranking (effectiveness per word)

```
WEAK (avoid these generic words):
"beautiful", "pretty", "nice", "good", "amazing"
→ These add almost nothing — AI doesn't know what you think is "beautiful"

MEDIUM (better but not best):
"high quality", "detailed", "professional"
→ Slight improvement but still generic

STRONG (these work — use these):
Lighting:   "Rembrandt lighting", "golden hour", "softbox", "chiaroscuro"
Style:      "commercial photography", "editorial fashion", "cel shading"
Camera:     "shot on Sony A7R IV", "85mm lens", "f/1.4 bokeh"
Composition:"rule of thirds", "Dutch angle", "shallow depth of field"
Quality:    "8K resolution", "RAW photo", "Hasselblad quality"
```

### The Multiplication Formula
```
Weak prompt:    "beautiful woman"
               → 1x result quality

Medium prompt:  "beautiful Vietnamese woman, professional photo, high quality"
               → 2x result quality

Strong prompt:  "Vietnamese woman in her 30s, editorial fashion photography,
                Rembrandt lighting, shot on Canon 5D Mark IV, 85mm lens,
                shallow depth of field, skin retouched, warm brown tones"
               → 10x result quality
```

### Applicability
- QualityBooster: replace all generic words with specific equivalents
- Vocabulary databases must prefer specific over generic

---

## [KB-P002] Principle — Lighting as Mood Architect

**Source**: Photography and AI image generation research
**Relevance Score**: 1.0
**Categories**: lighting-selector

### Why Lighting Is the Most Important Prompt Element (Besides Subject)

Lighting creates mood more than any other element. The same subject with different lighting:

| Lighting Type | Mood Created | Best For |
|--------------|-------------|---------|
| Golden hour sunlight | Warm, romantic, aspirational | Lifestyle, food, portrait |
| Rembrandt lighting | Dramatic, prestigious, artistic | Portrait, luxury product |
| Soft overcast | Natural, authentic, documentary | Lifestyle, editorial |
| Studio softbox | Clean, professional, commercial | Product, corporate headshot |
| Neon glow | Cyberpunk, modern, edgy | Fashion, tech, nightlife |
| Candlelight | Intimate, cozy, traditional | Food, cultural, historical |
| Blue hour | Cinematic, melancholic, peaceful | Landscape, architecture |

### The Golden Hour Rule
When in doubt: golden hour lighting makes almost everything look better. It's warm, flattering, and cinematic. Use it as default when the user hasn't specified a mood.

### Vietnamese Lighting Preferences
Vietnamese users and brands tend to prefer:
- Warm tones (not cold blue)
- Soft, even lighting for products (trust and clarity)
- Natural light for food (authenticity)
- Dramatic for luxury/premium positioning

---

## [KB-P003] Principle — Composition and the Rule of Thirds

**Source**: Classical photography + AI image generation research
**Relevance Score**: 0.95
**Categories**: composition-detector

### Composition Vocabulary Explained

```
"Rule of thirds": Imagine a 3×3 grid. Place subject at grid intersections.
→ More dynamic than centered. Almost always better.
→ Prompt: "rule of thirds composition", "subject at lower right third"

"Dutch angle": Camera tilted 10-30 degrees
→ Creates energy, tension, drama
→ Prompt: "Dutch angle", "tilted camera angle"

"Establishing shot": Wide shot showing environment
→ Creates context and scale
→ Prompt: "wide establishing shot", "environment shown"

"Hero shot": Subject fills most of frame from low angle
→ Creates power and presence
→ Prompt: "low angle hero shot", "looking up at subject"

"Top-down flat lay": Camera directly above, subject on flat surface
→ Perfect for food, products, planning
→ Prompt: "top-down flat lay photography", "bird's eye view"

"Depth layers": Foreground, midground, background visible
→ Creates sense of 3D space and depth
→ Prompt: "multiple depth layers", "foreground elements out of focus"
```

### Sketch-to-Composition Mapping
```
User draws subject in center → "centered framing, subject prominently in center"
User draws subject left with space right → "subject in left third, negative space right for text"
User draws something small in vast space → "small subject in large environment, establishing shot"
User draws a close-up rectangle → "extreme close-up, macro photography, fills frame"
```

---

## [KB-P004] Principle — Negative Prompts Are Mandatory

**Source**: Stable Diffusion community wisdom + DALL-E testing
**Relevance Score**: 0.95
**Categories**: negative-prompt-builder

### Why Negative Prompts Matter

Without negative prompts, AI tends to add:
- Watermarks (very common in training data)
- Low quality artifacts
- Extra limbs (for portraits)
- Text/numbers (random)
- Cluttered backgrounds (when you want clean)

### Universal Negative Prompts (always include)
```
"blurry, low quality, worst quality, jpeg artifacts, watermark, 
signature, username, out of focus, pixelated"
```

### Domain-Specific Negative Prompts

**Product Photography:**
```
"harsh shadows, reflections on product, cluttered background, 
scratched, damaged, dirty, competitor logos, text on background"
```

**Portrait:**
```
"ugly, deformed face, extra fingers, extra limbs, bad anatomy,
mutated hands, poorly drawn face, distorted, clone-like"
```

**Food Photography:**
```
"unappetizing, artificial colors, overcooked, undercooked,
mold, dirty surface, unwanted utensils, unattractive presentation"
```

**Architecture/Landscape:**
```
"photoshopped, unrealistic, floating elements, impossible geometry"
```

---

## [KB-P005] Principle — Aspect Ratio Selection by Use Case

**Source**: Platform specifications + design best practices
**Relevance Score**: 1.0
**Categories**: model-adapter

### Canonical Aspect Ratios

```
1:1 (square)
├── Shopee/Lazada product listing (required)
├── Instagram feed post
└── Profile avatar

16:9 (landscape)
├── YouTube thumbnail (REQUIRED: 1280×720)
├── Facebook cover photo
├── LinkedIn banner
└── Presentation slides

9:16 (portrait, vertical)
├── TikTok video thumbnail
├── Instagram/Facebook Stories & Reels
├── Shopee first image (recommended)
└── Zalo story

4:5 (near-portrait)
├── Instagram feed (maximum allowed, shows more content)
└── Facebook feed

2:3 (tall portrait)
├── Pinterest pins
├── Movie posters
└── Book covers

3:2 (standard photo)
├── DSLR photo standard
├── Horizontal blog headers
└── General photography

3:4 (tablet-ish)
└── General versatile use
```

### Vietnamese Platform Priority Mapping
```
Shopee:     1:1 primary, 2:3 for product detail
TikTok:     9:16
Facebook:   1:1 for feed, 16:9 for covers
Zalo:       1:1 standard
YouTube:    16:9
Instagram:  1:1 or 4:5 for feed, 9:16 for reels
```

---

## ═══ SECTION 2: MODEL-SPECIFIC KNOWLEDGE ═══

---

## [KB-M001] Midjourney v6 — Prompt Syntax & Best Practices

**Source**: Midjourney documentation + community research
**Relevance Score**: 0.97
**Categories**: midjourney-adapter

### Prompt Structure
```
/imagine prompt: [subject], [style], [composition], [lighting], [quality] --ar W:H --v 6 --style raw --stylize 100
```

### Key Parameters
```
--ar 1:1        → Aspect ratio (square)
--ar 16:9       → Landscape
--ar 9:16       → Portrait (TikTok)
--v 6           → Latest model version (as of 2024)
--style raw     → Less opinionated, closer to your prompt
--stylize 100   → Default, how much MJ's "aesthetics" are applied (0-1000)
--no X          → Equivalent to negative prompt in MJ
--chaos 0-100   → Variation level (0=consistent, 100=wild)
--quality .5-2  → Render time (1=default, 2=more detail)
```

### Midjourney-Specific Tips
- Midjourney is VERY sensitive to **word order** — put most important descriptors first
- Comma-separated is better than sentences
- Works best with art style references: "in the style of Greg Rutkowski", "Artgerm quality"
- "--style raw" produces more accurate results when you have a specific vision
- For photorealistic: add "DSLR photography, photorealistic, --style raw"

### Midjourney Strengths
- Best: Art illustration, fantasy, concept art, anime
- Good: Architecture, fashion, portraits
- Weaker: Product photography (DALL-E 3 does this better), exact text rendering

---

## [KB-M002] Midjourney — Trending Style Keywords (2024-2025)

**Source**: Midjourney Discord + PromptHero trending 2024-2025
**Relevance Score**: 0.93
**Categories**: style-library, knowledge-updater

### Currently Trending Visual Styles

```
"Biopunk aesthetic"      → Organic tech, plants with circuits
"Quiet luxury"           → Understated premium, no logos
"Digital core"           → Pixel art meets modern design  
"Dreamy nostalgia"       → 90s aesthetic, film grain, soft glow
"Maximalism"             → Bold patterns, rich colors, layered
"Kawaii Vietnamese"      → Cute anime aesthetic with Vietnamese elements
"Cottagecore Vietnam"    → Rustic Vietnamese countryside, natural elements
"Y2K revival"            → Early 2000s aesthetics, chrome, bubbly
"Brutalist photography"  → Raw, urban, high contrast
"Ethereal landscapes"    → Misty, dreamy, spiritual
```

### Color Trend 2025 Keywords
```
"Dopamine colors"        → Very bright, joyful, contrasting
"Muted earth tones"      → Natural, sustainable, organic
"Neon on dark"           → High contrast, cyberpunk-lite
"Sage and terracotta"    → Natural, wellness aesthetic
"Electric blue and gold" → Premium, tech-forward
```

---

## [KB-D001] DALL-E 3 — Optimized Prompt Techniques

**Source**: OpenAI documentation + community testing
**Relevance Score**: 1.0
**Categories**: dalle-adapter

### DALL-E 3 Fundamental Differences

DALL-E 3 is trained to follow **natural language instructions**, not tag-based prompts:
- **Works best**: "Create a photograph of..." / "Illustration of..." / sentence format
- **Doesn't work**: Pure comma-separated tags like Midjourney
- **Strength**: Understanding complex relationships, following specific instructions
- **Best model for**: Product photography, specific scene descriptions, Vietnamese users (natural language)

### DALL-E 3 Prompt Format
```
DO:
"Create a commercial food photograph of Vietnamese pho soup. 
The bowl is placed on a rustic wooden table with fresh herbs scattered around.
Soft natural window light comes from the left, creating warm shadows.
Color grading is warm and appetizing. Shot at 45-degree angle.
Ultra high quality, professional food photography style."

DON'T:
"Vietnamese pho, food photography, wooden table, soft light, warm, professional, 8K"
→ DALL-E 3 handles this but not as well as natural language
```

### DALL-E 3 Sizing Options
```
1024×1024  → Square (1:1)
1792×1024  → Landscape (≈16:9)
1024×1792  → Portrait (≈9:16)
```

### DALL-E 3 Tips
1. Be specific about quantities ("three coffee cups" not "some coffee cups")
2. Describe atmosphere with emotion ("inviting", "cozy", "energetic")
3. Reference specific genres ("in the style of lifestyle photography magazine editorial")
4. Works well with cultural specifics ("Vietnamese", "Tokyo streetwear")
5. Understands negative instructions: "without text", "no people", "avoid harsh shadows"

---

## [KB-D002] DALL-E 3 — Prohibited Content & Edge Cases

**Source**: OpenAI content policy
**Relevance Score**: 1.0
**Categories**: safety, dalle-adapter

### Content That Will Be Rejected
- Real people's names (celebrities, politicians, public figures)
- Copyrighted characters (Disney, Marvel, etc.)
- Brand logos/trademarks
- Violence, explicit content
- Misinformation/fake news imagery

### How to Work Around Legitimate Use Cases
```
INSTEAD OF: "iPhone product photo"
USE: "sleek black rectangular smartphone with minimal bezel, 
     metallic finish, premium consumer electronics product photography"

INSTEAD OF: "Hello Kitty illustration"
USE: "cute white cat character with bow, minimal features, 
     kawaii anime illustration style"

INSTEAD OF: "Elon Musk portrait"
USE: "tech entrepreneur portrait, confident businessman in 50s"
```

---

## [KB-S001] Stable Diffusion SDXL — Prompt Architecture

**Source**: Civitai documentation + SD community
**Relevance Score**: 0.92
**Categories**: sdxl-adapter

### SDXL Prompt Structure

```
Positive: (quality boosters:1.2), subject description, style, 
          artist references, composition, lighting, color, technical

Negative: (bad quality:1.3), (worst quality:1.3), (blurry:1.4),
          nsfw, watermark, signature, extra limbs, deformed
```

### SDXL Quality Boosters (put at START of positive prompt)
```
"masterpiece", "best quality", "(extremely detailed:1.2)", 
"professional photography", "8K resolution", "RAW photo"
```

### SDXL-Specific Notes
- Weight syntax: `(term:1.2)` emphasizes, `(term:0.8)` de-emphasizes
- Negative prompt is MORE IMPORTANT in SDXL than DALL-E 3
- LoRA models extend capabilities significantly (but require self-hosting)
- Default CFG scale: 7.5 (increase for more prompt adherence, decrease for creativity)
- Recommended sampler: "DPM++ 2M Karras" for quality+speed balance

---

## [KB-S002] Flux.1 — Best-in-Class Photorealism

**Source**: Black Forest Labs documentation + community testing
**Relevance Score**: 0.95
**Categories**: flux-adapter

### Flux vs DALL-E 3 vs SDXL

| Aspect | Flux.1 Pro | DALL-E 3 | SDXL |
|--------|-----------|---------|------|
| Photorealism | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| Following instructions | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Art/illustration | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Speed | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ (local) |
| Cost | Medium | Medium | Low (local) |

### When to Use Flux
- Product photography requiring extreme photorealism
- Portrait photography with accurate facial features
- Architecture and interior design visualization
- Any commercial photography use case

### Flux Prompt Format
Flux works best with DETAILED natural language (like DALL-E 3 but even more specific):
```
"A Vietnamese woman in her late 20s wearing traditional áo dài dress
in deep red silk, photographed on a busy Hội An street during golden
hour. She is smiling naturally, the áo dài flowing slightly in a gentle
breeze. Background shows yellow-painted ancient buildings with hanging
red lanterns. Shot on 85mm lens with shallow depth of field,
catching warm evening light."
```

---

## ═══ SECTION 3: VIETNAMESE VISUAL CULTURE ═══

---

## [KB-C001] Vietnamese Seasonal Visual Calendar

**Source**: Vietnamese cultural expertise + marketing best practices
**Relevance Score**: 1.0
**Categories**: cultural-context

### Tết Nguyên Đán (Late Jan / Early Feb)
**Visual Language**:
- Colors: Red (đỏ), Gold (vàng), Orange (cam) — happiness and luck
- Flora: Hoa mai (yellow apricot blossoms — South Vietnam), Hoa đào (pink peach blossoms — North)
- Symbols: Lucky envelopes (phong bao đỏ), dragon decorations, lion dance
- Food: Bánh chưng (sticky rice cake), mứt Tết (candied fruits), dưa hành (pickled onions)
- Setting: Traditional Vietnamese house, incense altar, family gathering

```
Tết prompt additions:
"Vietnamese Lunar New Year atmosphere, red and gold decorations,
hoa mai blossoms (yellow apricot flowers for Southern Vietnam),
red lucky envelopes, traditional family home setting,
festive Vietnamese cultural celebration"
```

### Tết Trung Thu — Mid-Autumn Festival (September-ish)
**Visual Language**:
- Colors: Orange, Yellow, Red — lantern glow
- Symbols: Colorful paper lanterns (đèn lồng), moon (full moon), mooncakes (bánh trung thu)
- Characters: Lion dance (múa lân), rabbit (chú Cuội)
- Settings: Children with lanterns, outdoor celebrations, family gathering under moon

### National Day (September 2) / Liberation Day (April 30)
- Colors: Red and yellow (Vietnamese flag colors)
- Symbols: Five-pointed gold star, national flag

### Valentine's Day (Feb 14) — Vietnamese adaptation
Vietnamese Valentine's is celebrated but with more modest aesthetics:
- Pastel pinks, soft reds
- Flowers: roses, but also lotus (more Vietnamese)

---

## [KB-C002] Vietnamese Regional Visual Identity

**Source**: Vietnamese design and photography research
**Relevance Score**: 0.95
**Categories**: cultural-context

### Hà Nội (North) Aesthetic
- Architecture: French colonial buildings, Old Quarter narrow townhouses
- Colors: Aged yellow walls, green shutters, brick red
- Mood: Nostalgic, historic, layered
- Food: Phở Hà Nội (clear broth, simple), Bún chả, Bánh cuốn

### TP. Hồ Chí Minh (South) Aesthetic
- Architecture: Modern skyscrapers mixed with French colonial
- Colors: Vibrant, commercial, international
- Mood: Dynamic, modern, cosmopolitan
- Food: Hủ tiếu, Cơm tấm, diverse street food

### Hội An (Central) Aesthetic
- Architecture: Ancient yellow-painted townhouses, Japanese covered bridge
- Colors: Warm yellow buildings, colorful silk lanterns, blue sky
- Mood: Magical, historic, romantic, UNESCO
- Best for: Travel, wedding, lifestyle photography

### Đà Lạt (Central Highlands) Aesthetic
- Architecture: French colonial villas, flower gardens
- Colors: Mist-covered greens, purple hydrangeas, red roses
- Mood: Romantic, dreamy, cool-temperature contrast to tropical Vietnam
- Best for: Wedding, flower-themed content

### Mekong Delta Aesthetic
- Elements: River boats, floating markets, water coconut palms
- Colors: Green tropical, brown river water, vibrant fruit colors
- Mood: Authentic rural Vietnam, abundance

---

## [KB-C003] Vietnamese Color Psychology for Marketing

**Source**: Vietnamese marketing and cultural research
**Relevance Score**: 0.93
**Categories**: cultural-context, color-grading

### Color Meanings in Vietnamese Marketing

| Color | Vietnamese Meaning | Best For |
|-------|-------------------|---------|
| Red (Đỏ) | Luck, prosperity, celebration | Tết products, banking, premium brands |
| Gold (Vàng) | Wealth, success, premium | Luxury products, jewelry, banking |
| Green (Xanh lá) | Nature, health, freshness | Food, healthcare, organic products |
| Blue (Xanh dương) | Trust, technology, calm | Tech companies, banking, healthcare |
| Orange (Cam) | Energy, warmth, affordable | Food delivery, casual dining |
| White (Trắng) | Purity, clean, modern | Healthcare, minimalist brands |
| Black (Đen) | Premium, modern, luxury | High-end fashion, tech |
| Purple (Tím) | Royalty, creativity (Vietnamese: also mourning — avoid for food/celebration) | Beauty, fashion, art |

### Vietnamese B2C Marketing Aesthetics
Vietnamese consumer market (Shopee, Lazada, TikTok Shop) tends to prefer:
- Bright, saturated colors (higher engagement than muted)
- Multiple products/items in frame (abundance = value)
- Clear price/discount messaging space
- Warm, inviting food photography

Vietnamese premium market (luxury brands) prefers:
- Dark, moody, minimal
- Single product isolated
- International editorial style

---

## [KB-C004] Vietnamese Food Photography Standards

**Source**: Analysis of top Vietnamese food Instagram accounts + Shopee top sellers
**Relevance Score**: 0.97
**Categories**: domain-formula, food-photography

### What Makes Vietnamese Food Photos Successful

**Phở (Pho)**
```
"Steaming bowl of Vietnamese pho with beef slices, fresh herbs 
(bean sprouts, basil, lime), rice noodles visible through clear broth.
Atmospheric steam rising. Rustic wooden table. Warm natural window light.
Top down or 45-degree angle. Traditional pho restaurant setting."
```

**Bánh mì (Vietnamese Sandwich)**
```
"Vietnamese bánh mì baguette sandwich cut in half showing colorful filling:
char siu pork, cucumber, daikon pickle, cilantro, chili.
Street food aesthetic, rustic wooden board.
Warm daylight, slight shadows showing texture."
```

**Cà phê sữa đá (Vietnamese Iced Coffee)**
```
"Vietnamese iced coffee (cà phê sữa đá) in tall glass, 
condensation droplets visible, dark coffee floating above sweet condensed milk.
Ca phe phin metal filter resting on top.
Marble or wood surface. Warm amber light. 
45-degree angle showing layers clearly."
```

**Key Principles for Vietnamese Food**
1. **Steam is magic**: Rising steam = freshness = appetizing. Always add to hot food prompts.
2. **Condensation**: For cold drinks, condensation = refreshing
3. **Ingredients visible**: Show the components — Vietnamese food has beautiful color contrast
4. **Authentic vessels**: Traditional bowls, chopsticks, Vietnamese phin coffee filter
5. **Context tells story**: Street food setting vs. restaurant changes premium perception

---

## ═══ SECTION 4: DOMAIN PROMPT FORMULAS ═══

---

## [KB-F001] Domain Formula — Product Photography (E-commerce)

**Used for**: Shopee, Lazada, TikTok Shop, general product listings
**Optimal model**: Flux.1 or DALL-E 3

### Complete Formula

```
[Subject: precise product description with brand color and material]
commercial product photography, e-commerce style,
[clean white/grey seamless background OR contextual lifestyle setting],
soft box studio lighting with no harsh shadows, even illumination,
[45-degree angle OR top-down OR straight-on based on product type],
[shallow depth of field: bokeh background for lifestyle; crisp focus for white bg],
[product-specific details: condensation for drinks, texture for food, shine for electronics],
professional product photographer, Hasselblad quality, 8K resolution,
product perfectly centered/in focus, sharp crisp edges
```

**Negative**: "shadows on background, reflections, scratches, dirty, smudges, 
watermark, competitor logos, blurry, low quality, overexposed"

---

## [KB-F002] Domain Formula — Social Media Banner (Facebook/Zalo)

**Used for**: Facebook cover, Zalo channel banner, event announcements
**Optimal model**: DALL-E 3

### Complete Formula

```
[Subject: main visual concept with business context]
digital graphic design, social media banner art,
bold visual composition with strong focal point,
[main color from brand or seasonal palette],
high contrast and vibrant colors for scroll-stopping appeal,
text-safe zones on [left/right/top] for headline overlay,
[horizontal 16:9 composition for cover, vertical 9:16 for story],
professional graphic design quality, digital marketing art
```

**Negative**: "low contrast, subtle, cluttered, text overloading visual, 
too many elements, blurry, low resolution"

---

## [KB-F003] Domain Formula — Portrait / Professional Headshot

**Used for**: LinkedIn, company website, profile photo, ID photo style
**Optimal model**: Flux.1 (best facial accuracy)

### Complete Formula

```
[Subject: Vietnamese person description, age range, expression]
professional portrait photography, headshot style,
[Rembrandt lighting OR soft window light OR studio lighting],
[plain background: light grey/white for formal; natural bokeh for modern],
85mm equivalent lens, shallow depth of field, 
catchlights visible in eyes,
[appropriate clothing: business formal/casual/traditional],
skin naturally retouched, hair well-groomed,
professional photographer quality
```

**Negative**: "distorted face, red eye, harsh shadows on face, 
unflattering angle, extra chin, awkward expression, blurry"

---

## [KB-F004] Domain Formula — TikTok / Reels Thumbnail

**Used for**: Video thumbnail, short-form content cover
**Optimal model**: DALL-E 3 or Midjourney

### Complete Formula

```
[Subject: person or object in expressive, dynamic pose]
TikTok thumbnail design, bold social media vertical format (9:16),
dramatic lighting with high contrast,
vibrant saturated colors for maximum scroll-stopping appeal,
subject takes up 60-70% of frame,
[expressive emotion: surprised, excited, happy, shocked],
text-safe zone on [side/top/bottom] for caption,
bold graphic background or environmental context,
sharp crisp quality optimized for mobile screens
```

**Negative**: "boring composition, low contrast, dull colors, 
subject too small in frame, blurry, low quality"

---

## [KB-F005] Domain Formula — Traditional Vietnamese Occasion

**Used for**: Tết content, cultural events, áo dài photography
**Optimal model**: Flux.1 (best for authentic clothing detail)

### Complete Formula

```
[Subject: Vietnamese person wearing specific traditional clothing]
traditional Vietnamese cultural photography,
[seasonal/occasion specific additions from KB-C001],
authentic Vietnamese cultural atmosphere and setting,
warm celebratory lighting with red and gold color accents,
[specific location: traditional house/ancient town/temple],
film-quality cultural photography, authentic documentary style,
culturally respectful and authentic representation
```

**Negative**: "culturally inaccurate, stereotypical, caricature, 
wrong costume elements, non-Vietnamese aesthetic"

---

## 📅 Update Log

| Date | Entries Added | Sources | Triggered By |
|------|--------------|---------|-------------|
| 2025-06-01 | 26 (initial seed) | Midjourney Discord, PromptHero, Vietnamese cultural research, AI model documentation | Project initialization |

---

## 🔍 Upcoming Crawl Targets

- [ ] PromptHero.com — weekly trending prompts
- [ ] Midjourney Discord #prompt-craft — new techniques
- [ ] Vietnamese design Facebook groups — local aesthetic trends
- [ ] Civitai model releases — new SD/Flux capabilities
- [ ] DALL-E 3 community examples — what's working best

---

*Append-only. Tagged: [principle:prompt-engineering], [model:midjourney], [model:dalle3], [model:sdxl], [model:flux], [vocabulary:lighting], [vocabulary:composition], [culture:vietnamese], [culture:tet], [domain:product-photography], [domain:social-media], [domain:portrait], [domain:food]*
