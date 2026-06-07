import type { ImageDomain } from '@/types';

const DOMAIN_KEYWORDS: Record<ImageDomain, string[]> = {
  product_photography: ['sản phẩm', 'shop', 'bán', 'thumbnail shopee', 'product', 'listing', 'ecommerce', 'e-commerce'],
  social_media_banner: ['banner', 'facebook', 'instagram', 'post', 'đăng', 'story', 'cover', 'bài đăng'],
  youtube_thumbnail: ['youtube', 'thumbnail', 'video', 'channel', 'kênh'],
  portrait_avatar: ['ảnh đại diện', 'avatar', 'chân dung', 'portrait', 'headshot', 'profile picture'],
  illustration: ['minh họa', 'vẽ', 'illustration', 'tranh', 'painting', 'drawing', 'anime', 'manga'],
  marketing_poster: ['poster', 'quảng cáo', 'event', 'sự kiện', 'advertisement', 'campaign', 'tờ rơi'],
  food_photography: ['đồ ăn', 'món', 'food', 'nhà hàng', 'quán', 'ăn', 'cơm', 'phở', 'bánh', 'cà phê', 'trà sữa', 'bún', 'chả'],
  fashion: ['thời trang', 'áo', 'quần', 'fashion', 'mặc', 'váy', 'đầm', 'suit', 'trang phục'],
  landscape: ['phong cảnh', 'landscape', 'thiên nhiên', 'nature', 'cảnh', 'núi', 'biển', 'rừng', 'sông'],
  architecture: ['kiến trúc', 'building', 'nhà', 'architecture', 'thiết kế', 'nội thất', 'interior'],
  concept_art: ['concept', 'ý tưởng', 'fantasy', 'sci-fi', 'tưởng tượng', 'viễn tưởng', 'cyberpunk'],
};

export function classifyDomain(text: string): ImageDomain {
  const lower = text.toLowerCase();

  for (const [domain, keywords] of Object.entries(DOMAIN_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return domain as ImageDomain;
    }
  }

  return 'social_media_banner';
}

export function detectLanguage(text: string): 'vi' | 'en' | 'mixed' {
  const viPattern = /[àáảãạâầấẩẫậăằắẳẵặèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
  const hasVietnamese = viPattern.test(text);

  if (!hasVietnamese) {
    return text.match(/[a-zA-Z]{3,}/) ? 'en' : 'mixed';
  }

  const hasEnglish = /[a-zA-Z]{3,}/.test(text);
  return hasEnglish ? 'mixed' : 'vi';
}

export function mapDomainToAspectRatio(domain: ImageDomain): string {
  const mapping: Record<ImageDomain, string> = {
    product_photography: '1:1',
    youtube_thumbnail: '16:9',
    social_media_banner: '16:9',
    portrait_avatar: '1:1',
    illustration: '2:3',
    marketing_poster: '2:3',
    food_photography: '1:1',
    fashion: '2:3',
    landscape: '3:2',
    architecture: '16:9',
    concept_art: '16:9',
  };
  return mapping[domain] || '1:1';
}
