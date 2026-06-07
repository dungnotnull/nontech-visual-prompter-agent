'use client';

import { useEffect, useState } from 'react';

interface StyleInfo {
  id: string;
  name: string;
  name_en: string;
  description: string;
  aspect_ratio: string;
  use_cases: string[];
}

interface StylePickerProps {
  selectedId: string;
  onSelect: (styleId: string) => void;
}

export default function StylePicker({ selectedId, onSelect }: StylePickerProps) {
  const [styles, setStyles] = useState<StyleInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/styles')
      .then((r) => r.json())
      .then((data) => {
        setStyles(data.styles || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex gap-2 overflow-x-auto pb-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-36 h-24 bg-gray-100 rounded-lg animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">
        Phong cách ảnh
      </label>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {styles.map((style) => (
          <button
            key={style.id}
            onClick={() => onSelect(style.id)}
            className={`flex-shrink-0 px-4 py-3 rounded-lg text-left transition-all border-2 min-w-[140px] ${
              selectedId === style.id
                ? 'border-blue-500 bg-blue-50 shadow-sm'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <div className="text-sm font-semibold text-gray-900 leading-tight">
              {style.name}
            </div>
            <div className="text-xs text-gray-500 mt-1">{style.description}</div>
            <div className="text-xs text-gray-400 mt-1">{style.aspect_ratio}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
