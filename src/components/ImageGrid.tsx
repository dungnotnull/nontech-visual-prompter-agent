'use client';

import type { GeneratedImage } from '@/types';

interface ImageGridProps {
  images: GeneratedImage[];
  selectedIndex: number | null;
  onSelect: (index: number) => void;
  loading: boolean;
}

export default function ImageGrid({
  images,
  selectedIndex,
  onSelect,
  loading,
}: ImageGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="aspect-square bg-gray-100 rounded-lg animate-pulse flex items-center justify-center"
          >
            <span className="text-gray-400 text-sm">Đang tạo...</span>
          </div>
        ))}
      </div>
    );
  }

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">Kết quả</label>
      <div className="grid grid-cols-2 gap-3">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
              selectedIndex === i
                ? 'border-blue-500 ring-2 ring-blue-200'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {img.url ? (
              /* eslint-disable-next-line @next/next/no-img-element -- external CDN URLs from DALL-E/Replicate, cannot optimize */
              <img
                src={img.url}
                alt={`Variation ${i + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                <span className="text-gray-400 text-xs">Không khả dụng</span>
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
              <span className="text-white text-xs font-medium">
                {img.variation_label || `Biến thể ${i + 1}`}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
