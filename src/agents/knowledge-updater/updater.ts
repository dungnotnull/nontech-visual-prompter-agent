import fs from 'fs';
import path from 'path';
import type { CulturalContext } from '@/types';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function _assertCulturalContextType(_: CulturalContext) {}

interface CrawlResult {
  source: string;
  timestamp: string;
  entries: Array<{
    term: string;
    category: string;
    notes: string;
  }>;
}

const KNOWLEDGE_LOG_PATH = path.join(process.cwd(), 'src', 'data', 'knowledge-update-log.json');

export function getSeasonalContext(): string | null {
  const now = new Date();
  const month = now.getMonth() + 1;

  if (month === 1 || month === 2) {
    return 'tết';
  } else if (month === 3 || month === 4) {
    return 'spring';
  } else if (month === 5 || month === 6) {
    return 'summer';
  } else if (month === 7 || month === 8) {
    return 'summer';
  } else if (month === 9 || month === 10) {
    return 'trung_thu';
  } else {
    return 'winter';
  }
}

export function getSeasonalStyleInjection(): string {
  const season = getSeasonalContext();

  switch (season) {
    case 'tết':
      return 'Vietnamese Lunar New Year atmosphere, red and gold decorations, festive celebration mood';
    case 'trung_thu':
      return 'mid-autumn festival atmosphere, colorful lanterns, warm evening light';
    case 'spring':
      return 'fresh spring atmosphere, blooming flowers, soft pastel tones';
    case 'summer':
      return 'vibrant summer energy, bright saturated colors, tropical atmosphere';
    case 'winter':
      return 'cozy winter atmosphere, warm indoor lighting, cool outdoor tones';
    default:
      return '';
  }
}

export function logKnowledgeUpdate(crawl: CrawlResult): void {
  try {
    let existing: CrawlResult[] = [];
    if (fs.existsSync(KNOWLEDGE_LOG_PATH)) {
      const raw = fs.readFileSync(KNOWLEDGE_LOG_PATH, 'utf-8');
      existing = JSON.parse(raw);
    }

    existing.push(crawl);
    const trimmed = existing.slice(-50);

    fs.writeFileSync(KNOWLEDGE_LOG_PATH, JSON.stringify(trimmed, null, 2));
  } catch {
    // non-critical, skip
  }
}

export function getStyleTrendKeywords(): string[] {
  const currentSeason = getSeasonalContext();

  const seasonalKeywords: Record<string, string[]> = {
    tết: ['tết decorations', 'lunar new year aesthetic', 'red and gold celebration', 'hoa mai', 'hoa đào'],
    trung_thu: ['mid-autumn lanterns', 'moon festival', 'children celebrations', 'mooncakes'],
    spring: ['spring flowers', 'fresh growth', 'pastel aesthetic', 'renewal theme'],
    summer: ['tropical vibrant', 'beach aesthetic', 'summer energy', 'bright saturated'],
    winter: ['cozy aesthetic', 'warm lighting', 'year-end celebration', 'festive preparation'],
  };

  const baseTrends = [
    'biopunk aesthetic',
    'quiet luxury',
    'dreamy nostalgia',
    'digital core',
    'maximalism',
    'minimalist editorial',
    'cinematic mood',
  ];

  const seasonal = currentSeason ? (seasonalKeywords[currentSeason] || []) : [];
  return [...baseTrends, ...seasonal];
}

export function shouldUpdateKnowledge(): boolean {
  try {
    if (!fs.existsSync(KNOWLEDGE_LOG_PATH)) return true;

    const raw = fs.readFileSync(KNOWLEDGE_LOG_PATH, 'utf-8');
    const updates: CrawlResult[] = JSON.parse(raw);

    if (updates.length === 0) return true;

    const lastUpdate = new Date(updates[updates.length - 1]?.timestamp || 0);
    const daysSinceUpdate = (Date.now() - lastUpdate.getTime()) / (1000 * 60 * 60 * 24);

    return daysSinceUpdate > 7;
  } catch {
    return true;
  }
}
