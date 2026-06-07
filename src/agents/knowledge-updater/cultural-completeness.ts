import type { CulturalContext } from '@/types';

export function getCompleteCulturalMapping(): Record<string, CulturalContext> {
  return {
    tết: {
      visual_elements: [
        'red lanterns',
        'yellow plum blossoms (hoa mai)',
        'pink peach blossoms (hoa đào)',
        'lucky red envelopes',
        'dragon decorations',
        'traditional Vietnamese house',
        'incense altar',
        'bánh chưng sticky rice cake',
      ],
      color_palette: 'red and gold, warm festive colors',
      atmosphere: 'Vietnamese Lunar New Year festive celebration',
    },
    trung_thu: {
      visual_elements: [
        'colorful paper lanterns',
        'mooncakes',
        'lion dance performers',
        'full moon night sky',
        'children with lanterns',
      ],
      color_palette: 'warm orange and yellow, lantern glow at night',
      atmosphere: 'mid-autumn festival celebration under full moon',
    },
    'áo dài': {
      visual_elements: [
        'traditional Vietnamese áo dài dress',
        'flowing silk fabric',
        'elegant mandarin collar',
        'Vietnamese traditional fashion',
      ],
      color_palette: 'elegant silk tones, classic Vietnamese color combinations',
      atmosphere: 'Vietnamese traditional grace and elegance',
      style_addition: 'Vietnamese traditional fashion editorial photography',
    },
    'nón lá': {
      visual_elements: [
        'Vietnamese conical hat nón lá',
        'woven palm leaf texture',
        'traditional Vietnamese countryside',
      ],
      color_palette: 'natural beige and cream tones',
      atmosphere: 'traditional Vietnamese rural life',
    },
    phở: {
      visual_elements: [
        'steaming Vietnamese pho bowl',
        'flat rice noodles',
        'thin beef slices',
        'fresh herbs bean sprouts basil',
        'lime wedge and chili',
      ],
      color_palette: 'warm rich broth tones, fresh herb greens',
      atmosphere: 'authentic Vietnamese street food atmosphere',
      style_addition: 'Vietnamese food photography editorial style',
      lighting: 'warm steam rising in soft natural light',
    },
    'bánh mì': {
      visual_elements: [
        'Vietnamese baguette sandwich',
        'colorful pickled vegetables',
        'char siu pork filling',
        'fresh cilantro and chili',
        'rustic Vietnamese street bakery',
      ],
      color_palette: 'warm bread tones, vibrant fresh vegetable colors',
      atmosphere: 'Vietnamese street food culture',
    },
    'cà phê': {
      visual_elements: [
        'Vietnamese iced coffee cà phê sữa đá',
        'metal ca phe phin filter',
        'condensation droplets on glass',
        'sweet condensed milk layers',
        'Vietnamese cafe atmosphere',
      ],
      color_palette: 'warm amber and cream coffee tones',
      atmosphere: 'Vietnamese coffee culture morning atmosphere',
      style_addition: 'Vietnamese coffee lifestyle photography',
      lighting: 'morning sunlight in Vietnamese cafe',
    },
    'hội an': {
      visual_elements: [
        'yellow painted ancient town buildings',
        'colorful silk lanterns hanging across streets',
        'Thu Bon river with boats',
        'Japanese covered bridge',
        'UNESCO heritage ancient town',
      ],
      color_palette: 'warm yellow architecture, colorful lanterns, blue river',
      atmosphere: 'magical ancient town UNESCO World Heritage site',
    },
    'hạ long': {
      visual_elements: [
        'limestone karst peaks rising from emerald water',
        'traditional wooden junk boats',
        'misty morning atmosphere',
        'dramatic natural landscape',
      ],
      color_palette: 'emerald green water, grey limestone, blue sky',
      atmosphere: 'UNESCO World Heritage natural wonder',
    },
    'sài gòn': {
      visual_elements: [
        'modern skyscrapers and French colonial buildings',
        'busy streets with motorbikes',
        'Bitexco Tower skyline',
        'street food vendors',
      ],
      color_palette: 'vibrant urban colors, neon night lights',
      atmosphere: 'dynamic modern Vietnamese metropolis',
    },
    'hà nội': {
      visual_elements: [
        'French colonial architecture',
        'Old Quarter narrow townhouses',
        'Hoan Kiem Lake with Turtle Tower',
        'yellow walls and green shutters',
        'ancient streets',
      ],
      color_palette: 'aged yellow, brick red, lake green tones',
      atmosphere: 'nostalgic thousand-year-old capital city',
    },
    'đà lạt': {
      visual_elements: [
        'French colonial villas',
        'colorful flower gardens',
        'purple hydrangeas',
        'pine forest mountains',
        'misty cool highland',
      ],
      color_palette: 'misty green mountains, purple and red flowers',
      atmosphere: 'romantic misty highland city of eternal spring',
    },
    'mekong': {
      visual_elements: [
        'river boats and sampans',
        'floating market with fresh fruits',
        'water coconut palms',
        'tropical green canals',
        'rural southern Vietnam',
      ],
      color_palette: 'tropical greens, brown river water, vibrant fruit colors',
      atmosphere: 'authentic rural Mekong Delta life',
    },
  };
}
