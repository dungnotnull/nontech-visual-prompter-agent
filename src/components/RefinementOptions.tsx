'use client';

interface RefinementOptionsProps {
  onRefine: (action: string) => void;
  loading: boolean;
}

const REFINEMENT_ACTIONS = [
  { id: 'more_photorealistic', label: 'Chân thực hơn', icon: '📸' },
  { id: 'more_artistic', label: 'Nghệ thuật hơn', icon: '🎨' },
  { id: 'different_angle', label: 'Góc khác', icon: '📐' },
  { id: 'different_mood', label: 'Tâm trạng khác', icon: '🌅' },
];

export default function RefinementOptions({
  onRefine,
  loading,
}: RefinementOptionsProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">
        Tinh chỉnh kết quả
      </label>
      <div className="flex flex-wrap gap-2">
        {REFINEMENT_ACTIONS.map((action) => (
          <button
            key={action.id}
            onClick={() => onRefine(action.id)}
            disabled={loading}
            className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {action.icon} {action.label}
          </button>
        ))}
      </div>
    </div>
  );
}
