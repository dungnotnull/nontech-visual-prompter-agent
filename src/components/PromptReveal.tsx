'use client';

import type { AddedTerm } from '@/types';

interface PromptRevealProps {
  prompt: string;
  userText: string;
  explanationVi: string;
  addedTerms: AddedTerm[];
  isExpanded: boolean;
  onToggle: () => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  lighting: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  style: 'bg-purple-100 text-purple-800 border-purple-200',
  quality: 'bg-green-100 text-green-800 border-green-200',
  composition: 'bg-blue-100 text-blue-800 border-blue-200',
  cultural: 'bg-red-100 text-red-800 border-red-200',
};

const CATEGORY_LABELS_VI: Record<string, string> = {
  lighting: 'Ánh sáng',
  style: 'Phong cách',
  quality: 'Chất lượng',
  composition: 'Bố cục',
  cultural: 'Văn hóa',
};

export default function PromptReveal({
  prompt,
  userText,
  explanationVi,
  addedTerms,
  isExpanded,
  onToggle,
}: PromptRevealProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Bạn nói
            </span>
          </div>
          <p className="text-sm text-gray-600 italic">&ldquo;{userText}&rdquo;</p>
        </div>

        <div className="text-gray-300 text-lg">→</div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-blue-500 uppercase tracking-wide">
              AI hiểu
            </span>
          </div>
          <p className="text-sm text-gray-900 font-medium leading-relaxed">{prompt}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {addedTerms.map((term) => (
          <span
            key={term.term}
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${CATEGORY_COLORS[term.category] || 'bg-gray-100 text-gray-700 border-gray-200'}`}
          >
            {CATEGORY_LABELS_VI[term.category] || term.category}: {term.term}
          </span>
        ))}
      </div>

      <button
        onClick={onToggle}
        className="text-sm text-blue-600 hover:text-blue-800 font-medium"
      >
        {isExpanded ? 'Thu gọn ▲' : 'Xem giải thích ▼'}
      </button>

      {isExpanded && (
        <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 space-y-2">
          <p className="text-sm text-blue-900">{explanationVi}</p>
          <ul className="space-y-1">
            {addedTerms.map((term) => (
              <li key={term.term} className="text-xs text-blue-700 flex gap-2">
                <span className="font-semibold whitespace-nowrap">&ldquo;{term.term}&rdquo;</span>
                <span>— {term.reason_vi}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
