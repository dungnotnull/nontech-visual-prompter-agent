# 🎨 nontech-visual-prompter-agent

> **Scribble your idea. Get professional art. No design skills needed.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC)](https://tailwindcss.com/)

An AI-powered creative agent that closes the **expression gap** — the distance between what a non-designer imagines and what an AI image generator needs to hear. Draw a rough sketch, type a few words in any language, and get back four professional-quality images with fully transparent, educational prompt breakdowns.

---

## Table of Contents

- [The Problem](#the-problem)
- [How It Works](#how-it-works)
- [Live Demo](#live-demo)
- [Features](#features)
- [Architecture](#architecture)
- [The 7-Layer Prompt Engine](#the-7-layer-prompt-engine)
- [Vietnamese Cultural Context](#vietnamese-cultural-context)
- [Domain Detection & Style Presets](#domain-detection--style-presets)
- [Quick Start](#quick-start)
- [API Reference](#api-reference)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Production Hardening](#production-hardening)
- [Contributing](#contributing)
- [License](#license)

---

## The Problem

A non-designer types `"nice coffee photo"` into an AI image generator. They get back a mediocre snapshot.

What they actually needed was:

```
A steaming cup of Vietnamese iced coffee (cà phê sữa đá),
commercial food photography, rule of thirds composition,
soft window light with subtle rim lighting, warm amber
color grading, 8K resolution, shot on Hasselblad, marble
surface, condensation droplets visible.
```

The gap between those two prompts is **domain vocabulary** and **prompt engineering knowledge** that non-designers shouldn't need to learn. This agent bridges that gap permanently.

### Why sketches matter

Text alone loses spatial information. A sketch — even a crude stick figure — preserves:

| What text misses | What a sketch captures |
|---|---|
| _"A woman near a building"_ | Where in the frame? What size? |
| _"Coffee on a table"_ | Close-up or wide? What angle? |
| _"Logo at top, text below"_ | Exact proportions and text-safe zones |

---

## How It Works

```
┌─────────────────────────────────────────────────┐
│  INPUT                                           │
│  Canvas sketch + text description + style pick   │
└────────────────────┬────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────┐
│  SKETCH ANALYZER                                 │
│  Claude Vision interprets composition, subjects, │
│  spatial relationships, intent                   │
└────────────────────┬────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────┐
│  PROMPT ARCHITECT (7-layer engine)               │
│  Subject → Style → Composition → Lighting →      │
│  Color → Quality → Negative                      │
│  + Cultural layer (auto-detected)                │
└────────────────────┬────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────┐
│  MODEL ADAPTER                                    │
│  Same concept → 4 different syntaxes:            │
│  DALL-E 3 / Flux.1 / SDXL / Midjourney           │
└────────────────────┬────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────┐
│  IMAGE GENERATION (parallel 4 variations)        │
│  • Original prompt                               │
│  • Alternate lighting                            │
│  • More photorealistic                           │
│  • Different composition                         │
└────────────────────┬────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────┐
│  RESULT + REFINEMENT                             │
│  Show images, explain prompt additions,          │
│  offer 4 refinement directions, download         │
└─────────────────────────────────────────────────┘
```

### Real Example

**Input**: User draws a rectangle in the center, types `"cà phê Shopee"`, selects "E-commerce Product" style

**Agent builds**:
- **Subject**: Vietnamese iced coffee (cà phê sữa đá), tall glass, condensation droplets
- **Style**: commercial product photography, e-commerce style
- **Composition**: centered product, rule of thirds, 45-degree angle
- **Lighting**: soft box lighting, even illumination, no harsh shadows
- **Color**: warm amber coffee tones, cream and brown palette
- **Quality**: 8K resolution, Hasselblad quality, sharp product focus
- **Cultural**: Vietnamese coffee culture aesthetics, ca phe phin filter visible
- **Negative**: shadows, cluttered background, watermark, low quality

**Output**: 4 professional product photos ready for Shopee listing

---

## Live Demo

```
npm run dev → http://localhost:3000
```

1. Draw on the canvas (stick figures, rectangles, circles — anything)
2. Type your idea in Vietnamese or English
3. Pick a style preset
4. Hit **Generate ✨**
5. View results, read what the AI added to your prompt, refine or download

---

## Features

### Input

- **Canvas sketch** with pen, eraser, rectangle, and ellipse tools
- **Rule-of-thirds grid** overlay (toggleable)
- **Undo** (20 levels) and clear
- **Touch support** for mobile drawing
- **Text description** with bilingual Vietnamese/English support
- **8 style presets** with one-click selection
- **3 AI models**: DALL-E 3, Flux.1 Pro, Stable Diffusion SDXL

### Output

- **4 image variations** generated in parallel
- **Prompt reveal panel** showing your words vs. what the AI built
- **Color-coded term badges** by category (lighting, style, quality, composition, cultural)
- **Vietnamese explanations** for every addition
- **4 refinement directions**: more photorealistic, more artistic, different angle, different mood

### Intelligence

- **11-domain classifier**: product_photography, food_photography, social_media_banner, youtube_thumbnail, portrait_avatar, illustration, marketing_poster, fashion, landscape, architecture, concept_art
- **13 Vietnamese cultural triggers**: Tết, Trung Thu, áo dài, nón lá, phở, bánh mì, cà phê, Hội An, Hạ Long, Sài Gòn, Hà Nội, Đà Lạt, Mekong
- **Seasonal awareness**: auto-detects current month for Tết (Jan-Feb), Trung Thu (Sep), seasonal styles
- **User learning**: localStorage tracks your preferences over time, adapts aesthetic profile
- **Prompt quality scoring**: validates all 7 layers, detects generic words

---

## Architecture

### Data Flow

```
page.tsx (React frontend)
    │
    ├── Canvas sketch → base64 PNG
    ├── Text input → user description
    ├── Style picker → preset ID
    └── Model picker → target model
         │
         ↓ POST /api/generate
         │
    orchestrator.ts
         ├── intent-classifier.ts → domain detection
         ├── cultural-context-injector.ts → Vietnamese triggers
         ├── sketch-analyzer/
         │   ├── vision-analyzer.ts → Claude Vision API
         │   ├── composition-detector.ts → spatial analysis
         │   └── intent-classifier.ts → domain from sketch
         ├── prompt-architect/
         │   ├── layer-builder.ts → 7-layer assembly
         │   ├── domain-formulas.ts → 11 domain templates
         │   ├── quality-validator.ts → scoring
         │   └── variation-engine.ts → 4 variations
         ├── model-adapter/
         │   ├── adapters.ts → per-model formatting
         │   └── generation-orchestrator.ts → dispatch
         └── tools/
             ├── llm-client.ts → Anthropic
             ├── dalle-client.ts → OpenAI
             └── replicate-client.ts → Replicate
```

### API Routes

| Route | Method | Auth | Rate Limit | Description |
|---|---|---|---|---|
| `/api/generate` | POST | API keys | 30/min | Full pipeline: analyze → build → generate 4 images |
| `/api/analyze-sketch` | POST | API keys | 30/min | Vision API sketch analysis only |
| `/api/styles` | GET | None | 30/min | Returns all 8 style presets |
| `/api/refine` | POST | API keys | 30/min | Refine a prompt (more photorealistic, different angle, etc.) |

All routes:
- Validate input with size limits (2MB sketch, 1000-char text)
- Return consistent `{ error: string }` on failure
- Include CORS headers via middleware
- Rate-limited per IP (30 requests per 60-second window)

---

## The 7-Layer Prompt Engine

Every generated prompt passes through seven mandatory layers plus an optional cultural layer:

| Layer | What it does | Example vocabulary |
|---|---|---|
| **Subject** | Precise description of main subject(s) | "Vietnamese iced coffee in tall glass, condensation droplets" |
| **Style** | Art style, medium, technique | "commercial food photography, editorial food styling" |
| **Composition** | Camera angle, framing, depth | "rule of thirds, 45-degree angle, shallow depth of field" |
| **Lighting** | Light source, direction, quality | "soft natural window light, golden hour warmth" |
| **Color** | Palette, grading, mood | "warm amber and cream tones, rich saturated food colors" |
| **Quality** | Technical markers, resolution | "8K, macro photography, Sony A7R IV, food stylist" |
| **Negative** | What to exclude | "blurry, overexposed, unappetizing, watermark, low quality" |
| **Cultural** | Vietnamese visual vocabulary | "ca phe phin filter, Vietnamese cafe atmosphere" |

### Quality Validation

Every prompt passes through `scorePromptQuality()`:
- Checks all 7 layers are populated
- Detects generic words (`beautiful`, `nice`, `amazing`) and flags them
- Validates subject length and negative prompt completeness
- Scores 0–100; <70 triggers a non-professional flag

---

## Vietnamese Cultural Context

The agent uniquely understands Vietnamese visual culture — not generic "Asian" aesthetics.

### 13 Cultural Triggers

| Trigger | Injects |
|---|---|
| `tết` | Red/gold palette, plum blossoms, dragon decorations, lucky envelopes, bánh chưng |
| `trung thu` | Paper lanterns, mooncakes, lion dance, full moon, children celebrations |
| `áo dài` | Flowing silk fabric, mandarin collar, traditional Vietnamese fashion photography |
| `nón lá` | Conical hat, woven palm leaf texture, countryside aesthetic |
| `phở` | Steaming bowl, rice noodles, beef slices, fresh herbs, lime/chili |
| `bánh mì` | Vietnamese baguette, pickled vegetables, char siu, cilantro, street food setting |
| `cà phê` | Iced coffee layers, phin filter, condensation, Vietnamese cafe morning light |
| `hội an` | Yellow ancient buildings, silk lanterns, Thu Bon river, Japanese bridge |
| `hạ long` | Limestone karsts, emerald water, wooden junks, misty atmosphere |
| `sài gòn` | Skyscrapers, French colonial, motorbikes, Bitexco Tower, neon night |
| `hà nội` | Old Quarter, Hoan Kiem Lake, Turtle Tower, yellow walls, green shutters |
| `đà lạt` | French villas, flower gardens, purple hydrangeas, pine mist |
| `mekong` | River boats, floating markets, coconut palms, tropical canals |

### Seasonal Awareness

The `knowledge-updater` dynamically injects seasonal context based on the current calendar month:

| Months | Season | Injected Style |
|---|---|---|
| Jan–Feb | Tết | "Vietnamese Lunar New Year, red and gold decorations, festive" |
| Mar–Apr | Spring | "fresh spring atmosphere, blooming flowers, soft pastel" |
| May–Aug | Summer | "vibrant summer energy, bright saturated colors, tropical" |
| Sep–Oct | Trung Thu | "mid-autumn festival, colorful lanterns, warm evening light" |
| Nov–Dec | Winter | "cozy winter atmosphere, warm indoor lighting" |

---

## Domain Detection & Style Presets

### 11 Domains

| Domain | Vietnamese Cues | Prompt Strategy |
|---|---|---|
| `product_photography` | "sản phẩm", "shop", "listing" | Studio lighting, clean background, e-commerce optimized |
| `food_photography` | "đồ ăn", "món", "phở", "bánh" | Macro, steam rising, condensation, warm tones |
| `social_media_banner` | "banner", "facebook", "post" | Bold hierarchy, text-safe zones, vibrant colors |
| `youtube_thumbnail` | "youtube", "video", "kênh" | Subject 70% of frame, high contrast, CTR design |
| `portrait_avatar` | "chân dung", "avatar", "headshot" | Rembrandt lighting, 85mm lens, skin retouched |
| `illustration` | "vẽ", "minh họa", "anime" | Art style specification, cel shading, vector |
| `marketing_poster` | "poster", "quảng cáo", "event" | Commercial art, brand-safe, campaign-ready |
| `fashion` | "thời trang", "váy", "suit" | Editorial photography, Vogue quality |
| `landscape` | "phong cảnh", "núi", "biển" | Atmospheric depth, National Geographic quality |
| `architecture` | "kiến trúc", "building", "nội thất" | Perspective corrected, sharp details |
| `concept_art` | "concept", "fantasy", "sci-fi" | Epic scale, cinematic, ArtStation quality |

### 8 Style Presets

| Preset | Ratio | Best For |
|---|---|---|
| 📦 Shopee Product | 1:1 | E-commerce product listings |
| 🎬 TikTok Thumbnail | 9:16 | Short-form video covers |
| ▶️ YouTube Thumbnail | 16:9 | Video thumbnails, CTR optimized |
| 🎨 Anime/Manga | 2:3 | Illustration, character art |
| 📸 Natural Photo | 3:2 | Lifestyle, documentary |
| ✨ Luxury Brand | 2:3 | Premium, editorial, dark/moody |
| 🇻🇳 Vietnamese Aesthetic | 3:2 | Traditional + contemporary Vietnam |
| 🍜 Food Photography | 1:1 | Restaurant-quality food images |

---

## Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9
- Three API keys (free tiers available for all):

| Service | Sign Up | Free Tier |
|---|---|---|
| Anthropic Claude | [console.anthropic.com](https://console.anthropic.com/) | $5 credit |
| OpenAI (DALL-E 3) | [platform.openai.com](https://platform.openai.com/) | Usage-based |
| Replicate (Flux/SDXL) | [replicate.com](https://replicate.com/) | Free tier available |

### Installation

```bash
git clone https://github.com/dungnotnull/nontech-visual-prompter-agent.git
cd nontech-visual-prompter-agent
npm install
cp .env.example .env.local
```

Edit `.env.local`:

```env
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...
REPLICATE_API_TOKEN=r8_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Development

```bash
npm run dev        # Start dev server at localhost:3000
npm run typecheck  # TypeScript validation
npm run lint       # ESLint
```

### Production

```bash
npm run build
npm start
```

---

## Project Structure

```
nontech-visual-prompter-agent/
├── LICENSE
├── README.md
├── CONTRIBUTING.md
├── CLAUDE.md                          # Agent identity & design spec
├── PROJECT-detail.md                  # Full technical specification
├── PROJECT-DEVELOPMENT-PHASE-TRACKING.md
├── SECOND-KNOWLEDGE-BRAIN.md          # Prompt engineering knowledge base
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── .github/
│   ├── workflows/ci.yml              # CI: typecheck, lint, build
│   └── ISSUE_TEMPLATE/
│       ├── config.yml
│       ├── bug.yml
│       └── feature.yml
└── src/
    ├── middleware.ts                  # Rate limiting + CORS
    ├── app/
    │   ├── layout.tsx                 # Root layout + SEO metadata
    │   ├── page.tsx                   # Main application (canvas + controls + results)
    │   ├── error.tsx                  # Route-level error boundary
    │   ├── global-error.tsx           # Root error boundary
    │   ├── loading.tsx                # Suspense fallback
    │   ├── not-found.tsx              # 404 page
    │   ├── globals.css
    │   └── api/
    │       ├── generate/route.ts      # POST: full generation pipeline
    │       ├── analyze-sketch/route.ts # POST: Vision sketch analysis
    │       ├── styles/route.ts        # GET: style presets
    │       └── refine/route.ts        # POST: prompt refinement
    ├── agents/
    │   ├── orchestrator.ts            # Main pipeline coordinator
    │   ├── intent-classifier.ts       # 11-domain text classifier
    │   ├── prompt-architect/
    │   │   ├── layer-builder.ts       # 7-layer prompt assembly (text + sketch paths)
    │   │   ├── domain-formulas.ts     # 11 domain prompt templates
    │   │   ├── cultural-context-injector.ts
    │   │   ├── quality-validator.ts   # Prompt scoring + generic detection
    │   │   └── variation-engine.ts    # Lighting/composition alternation
    │   ├── sketch-analyzer/
    │   │   ├── vision-analyzer.ts     # Claude Vision API integration
    │   │   ├── composition-detector.ts # Framing, depth, text zones, aspect ratio
    │   │   └── intent-classifier.ts   # Domain from sketch structure
    │   ├── model-adapter/
    │   │   ├── adapters.ts            # DALL-E 3, Flux, SDXL, Midjourney formatters
    │   │   └── generation-orchestrator.ts # Variation building + model dispatch
    │   ├── style-library/
    │   │   └── style-manager.ts       # YAML style preset loader
    │   ├── user-learning/
    │   │   └── preferences.ts         # localStorage: sessions, feedback, aesthetic profile
    │   └── knowledge-updater/
    │       ├── updater.ts             # Seasonal trends, crawl logging
    │       └── cultural-completeness.ts # Full 13-trigger cultural library
    ├── components/
    │   ├── SketchCanvas.tsx           # Drawing canvas with tools + undo
    │   ├── StylePicker.tsx            # Horizontal scrollable preset cards
    │   ├── TextInput.tsx              # Text input + generate button
    │   ├── ModelPicker.tsx            # DALL-E vs Flux vs SDXL selector
    │   ├── ImageGrid.tsx              # 2×2 result grid with selection
    │   ├── PromptReveal.tsx           # Educational prompt panel
    │   ├── RefinementOptions.tsx      # Refinement action buttons
    │   └── ActionBar.tsx              # Download, copy, like/dislike
    ├── tools/
    │   ├── env.ts                     # Lazy env validation
    │   ├── llm-client.ts              # Anthropic Claude API
    │   ├── dalle-client.ts            # OpenAI DALL-E 3 API
    │   └── replicate-client.ts        # Replicate Flux/SDXL + async polling
    ├── types/
    │   └── index.ts                   # All TypeScript interfaces & types
    ├── prompts/
    │   ├── sketch-analysis-prompt.md
    │   ├── prompt-generation-prompt.md
    │   ├── style-expansion-prompt.md
    │   └── refinement-prompt.md
    └── data/
        ├── styles.yaml                # 8 core style presets
        ├── lighting-terms.json        # 50+ lighting vocabulary terms
        ├── composition-terms.json     # 40+ composition terms
        ├── art-styles.json            # 60+ art style references
        ├── quality-terms.json         # Per-domain quality markers
        └── vietnamese-art-context/
            ├── cultural-keywords.json  # 13 cultural triggers
            ├── color-meanings.json     # Vietnamese color psychology
            ├── festival-themes.json    # Seasonal festival themes
            └── traditional-motifs.json # Traditional Vietnamese motifs
```

---

## Tech Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Framework** | Next.js 15 (App Router) | Full-stack, same language front/back, easy deployment |
| **Language** | TypeScript 5.7 (strict) | Type safety across the entire pipeline |
| **Styling** | Tailwind CSS 3.4 | Utility-first, responsive by default |
| **Canvas** | Raw Canvas API | No Fabric.js dependency, full touch + mouse support |
| **Vision AI** | Anthropic Claude Sonnet 4 | Best at interpreting rough sketches + multilingual context |
| **Text AI** | Anthropic Claude Sonnet 4 | Deep understanding of artistic vocabulary |
| **Image Gen 1** | OpenAI DALL-E 3 | Best natural language understanding |
| **Image Gen 2** | Flux.1 Pro (via Replicate) | State-of-the-art photorealism |
| **Image Gen 3** | Stable Diffusion SDXL (via Replicate) | Maximum control, community models |
| **Data** | YAML + JSON | Human-readable, version-controlled vocabulary |
| **Preferences** | localStorage | No account required, privacy-respecting |
| **Middleware** | Next.js Edge | Rate limiting (30 req/min), CORS headers |

---

## Production Hardening

- **Lazy env validation** — validates API keys only when first used, not at build time. CI-safe with dummy keys
- **Middleware** — rate limiting (30 requests per 60s per IP), CORS headers, `Retry-After` headers on 429
- **Input validation** — userText ≤ 1000 chars, sketch base64 ≤ 2MB, model enum whitelist
- **Error boundaries** — `error.tsx` (route-level), `global-error.tsx` (root), `not-found.tsx` (404)
- **Loading states** — `loading.tsx` Suspense fallback, skeleton placeholders in ImageGrid
- **`<img>` with `loading="lazy"`** — external CDN images from DALL-E/Replicate can't use `next/image`
- **SEO metadata** — OpenGraph, Twitter Cards, robots, keywords, canonical URL
- **CI pipeline** — `.github/workflows/ci.yml` runs typecheck, lint, build on push/PR
- **Issue templates** — bug report and feature request forms
- **`.gitignore`** — covers `.env*`, `.next`, `node_modules`, build artifacts

---

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines and project conventions.

### Quick Start for Contributors

```bash
npm install
cp .env.example .env.local   # Fill in API keys
npm run dev                   # Start developing
npm run typecheck             # Verify types
npm run lint                  # Verify style
npm run build                 # Verify production build
```

### Commit Convention

- `feat:` — new feature
- `fix:` — bug fix
- `docs:` — documentation
- `refactor:` — code restructuring
- `data:` — vocabulary/style data changes

---

## License

MIT — see [LICENSE](LICENSE) for full text.

---

**Built for creators who don't speak "designer."** 🇻🇳
