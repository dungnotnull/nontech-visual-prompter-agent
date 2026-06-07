export function alternateLighting(current: string): string {
  const alternatives: Record<string, string[]> = {
    'soft box lighting': ['golden hour sunlight', 'dramatic Rembrandt lighting', 'natural window light'],
    'golden hour sunlight': ['soft overcast daylight', 'blue hour twilight', 'studio softbox lighting'],
    'dramatic lighting': ['soft ambient lighting', 'natural daylight', 'moody atmospheric lighting'],
    'natural window light': ['golden hour backlight', 'studio lighting', 'warm candlelight'],
  };

  for (const [key, alts] of Object.entries(alternatives)) {
    if (current.toLowerCase().includes(key)) {
      return alts[Math.floor(Math.random() * alts.length)] ?? alts[0];
    }
  }

  return 'golden hour natural light';
}

export function alternateComposition(current: string): string {
  const alternatives: Record<string, string[]> = {
    'centered': ['rule of thirds composition', 'asymmetric framing', 'Dutch angle'],
    'rule of thirds': ['centered framing', 'dynamic diagonal composition', 'golden ratio composition'],
    'close-up': ['wide establishing shot', 'medium shot', 'extreme close-up'],
    'wide': ['close-up detail', 'medium intimate shot', 'extreme establishing shot'],
  };

  for (const [key, alts] of Object.entries(alternatives)) {
    if (current.toLowerCase().includes(key)) {
      return alts[Math.floor(Math.random() * alts.length)] ?? alts[0];
    }
  }

  return 'rule of thirds, dynamic framing';
}
