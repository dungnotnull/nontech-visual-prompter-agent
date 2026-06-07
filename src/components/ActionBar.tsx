'use client';

interface ActionBarProps {
  onDownload: () => void;
  onCopyPrompt: () => void;
  onLike: () => void;
  onDislike: () => void;
  showDownload: boolean;
  showCopy: boolean;
  liked: boolean | null;
  copied: boolean;
}

export default function ActionBar({
  onDownload,
  onCopyPrompt,
  onLike,
  onDislike,
  showDownload,
  showCopy,
  liked,
  copied,
}: ActionBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {showDownload && (
        <button
          onClick={onDownload}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition-colors"
        >
          📥 Tải ảnh
        </button>
      )}

      {showCopy && (
        <button
          onClick={onCopyPrompt}
          className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 transition-colors"
        >
          {copied ? '✅ Đã copy' : '📋 Copy prompt'}
        </button>
      )}

      <div className="h-6 w-px bg-gray-200 mx-1" />

      <button
        onClick={onLike}
        className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
          liked === true
            ? 'border-green-300 bg-green-50 text-green-700'
            : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
        }`}
      >
        👍
      </button>

      <button
        onClick={onDislike}
        className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
          liked === false
            ? 'border-red-300 bg-red-50 text-red-700'
            : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
        }`}
      >
        👎
      </button>
    </div>
  );
}
