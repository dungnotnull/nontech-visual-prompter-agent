# Contributing

## Setup

```bash
npm install
cp .env.example .env.local
# Fill in API keys
npm run dev
```

## Project Structure

See [README.md](README.md) for architecture overview.

## Development Guidelines

- TypeScript strict mode — all code must pass `npx tsc --noEmit`
- ESLint configured with Next.js rules — run `npm run lint` before committing
- Components are client-side where needed (`'use client'` directive)
- API routes are Server Components (Next.js App Router convention)
- Style presets and vocabulary are in `src/data/` as YAML/JSON
- Prompt engineering formulas are in `src/agents/prompt-architect/`
- Model-specific formatting is in `src/agents/model-adapter/`

## Adding New Features

### Adding a Style Preset
Edit `src/data/styles.yaml` — add a new entry following the existing format. The style will automatically appear in the UI.

### Adding a Domain
1. Add to `ImageDomain` type in `src/types/index.ts`
2. Add domain formula in `src/agents/prompt-architect/domain-formulas.ts`
3. Add keywords in `src/agents/intent-classifier.ts`

### Adding a Cultural Trigger
Edit `src/data/vietnamese-art-context/cultural-keywords.json` — add a new key with visual elements, color palette, and atmosphere.

## Commit Convention

- `feat:` — new feature
- `fix:` — bug fix
- `docs:` — documentation
- `refactor:` — code restructuring
- `style:` — formatting, linting
- `data:` — vocabulary/style data changes

## Questions?

Open an issue or start a discussion.
