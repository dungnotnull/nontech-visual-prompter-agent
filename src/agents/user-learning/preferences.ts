import type { GenerationSession } from '@/types';

const STORAGE_KEY_SESSIONS = 'nvpa_sessions';
const STORAGE_KEY_FEEDBACK = 'nvpa_feedback';
const STORAGE_KEY_PREFS = 'nvpa_preferences';
const MAX_SESSIONS = 50;

export interface UserPreferences {
  preferred_styles: string[];
  preferred_model: string;
  aesthetic_profile: {
    realism_preference: number;
    color_vibrancy: number;
    style_diversity: 'experimental' | 'consistent';
  };
  session_count: number;
  last_used: number;
}

export function getDefaultPreferences(): UserPreferences {
  return {
    preferred_styles: [],
    preferred_model: 'dalle3',
    aesthetic_profile: {
      realism_preference: 0.6,
      color_vibrancy: 0.5,
      style_diversity: 'consistent',
    },
    session_count: 0,
    last_used: Date.now(),
  };
}

export function getUserPreferences(): UserPreferences {
  if (typeof window === 'undefined') return getDefaultPreferences();

  try {
    const raw = localStorage.getItem(STORAGE_KEY_PREFS);
    if (!raw) return getDefaultPreferences();
    return JSON.parse(raw) as UserPreferences;
  } catch {
    return getDefaultPreferences();
  }
}

export function saveUserPreferences(prefs: UserPreferences): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify(prefs));
  } catch {
    // storage full or unavailable
  }
}

export function saveSession(data: {
  prompt: { full_prompt: string };
  images: Array<{ url: string; variation_label: string; model: string }>;
  selectedStyle: { id: string; name: string };
  domain: string;
  qualityScore: number;
}): void {
  if (typeof window === 'undefined') return;

  try {
    const session: GenerationSession = {
      id: `session-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      timestamp: Date.now(),
      prompt: {
        full_prompt: data.prompt.full_prompt,
        subject: '',
        style: '',
        composition: '',
        lighting: '',
        color_grading: '',
        quality_markers: '',
        negative_prompt: '',
        explanation_vi: '',
        added_terms: [],
        recommended_aspect_ratio: '1:1',
        recommended_model_settings: { aspect_ratio: '1:1' },
      },
      images: data.images.map((img) => ({
        url: img.url,
        prompt: '',
        model: img.model as 'dalle3' | 'flux' | 'sdxl' | 'midjourney',
        variation_label: img.variation_label,
      })),
      selected_model: (data.images[0]?.model || 'dalle3') as 'dalle3' | 'flux' | 'sdxl' | 'midjourney',
    };

    const raw = localStorage.getItem(STORAGE_KEY_SESSIONS);
    const sessions: GenerationSession[] = raw ? JSON.parse(raw) : [];
    sessions.unshift(session);

    const trimmed = sessions.slice(0, MAX_SESSIONS);
    localStorage.setItem(STORAGE_KEY_SESSIONS, JSON.stringify(trimmed));

    const prefs = getUserPreferences();
    prefs.session_count += 1;
    prefs.last_used = Date.now();

    if (data.selectedStyle?.id && !prefs.preferred_styles.includes(data.selectedStyle.id)) {
      prefs.preferred_styles.push(data.selectedStyle.id);
      if (prefs.preferred_styles.length > 10) {
        prefs.preferred_styles = prefs.preferred_styles.slice(-10);
      }
    }

    saveUserPreferences(prefs);
  } catch {
    // storage full or unavailable
  }
}

export function saveFeedback(type: 'liked' | 'disliked'): void {
  if (typeof window === 'undefined') return;

  try {
    const raw = localStorage.getItem(STORAGE_KEY_FEEDBACK);
    const feedback: Array<{ type: 'liked' | 'disliked'; timestamp: number }> = raw ? JSON.parse(raw) : [];
    feedback.unshift({ type, timestamp: Date.now() });

    const trimmed = feedback.slice(0, 100);
    localStorage.setItem(STORAGE_KEY_FEEDBACK, JSON.stringify(trimmed));

    const likedCount = trimmed.filter((f) => f.type === 'liked').length;
    const total = trimmed.length;

    if (total >= 5) {
      const ratio = likedCount / total;
      const prefs = getUserPreferences();
      prefs.aesthetic_profile.realism_preference = Math.round(
        Math.max(0.1, Math.min(0.9, ratio)),
      );
      saveUserPreferences(prefs);
    }
  } catch {
    // storage full or unavailable
  }
}

export function detectUserAesthetic(): string | null {
  const prefs = getUserPreferences();
  if (prefs.session_count < 3) return null;

  const prefs2 = prefs.aesthetic_profile;

  if (prefs2.realism_preference > 0.7) {
    return 'Bạn có vẻ thích ảnh chân thực. Tự động chọn phong cách Natural Photo.';
  } else if (prefs2.realism_preference < 0.3) {
    return 'Bạn có vẻ thích phong cách nghệ thuật. Tự động chọn phong cách Anime/Manga.';
  }

  return null;
}

export function getPreferredStyleId(): string | null {
  const prefs = getUserPreferences();
  if (prefs.preferred_styles.length === 0) return null;

  const lastUsed = prefs.preferred_styles[prefs.preferred_styles.length - 1];
  return lastUsed || null;
}
