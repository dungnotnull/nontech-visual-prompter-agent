'use client';

interface ModelPickerProps {
  selected: string;
  onSelect: (model: string) => void;
}

const MODELS = [
  { id: 'dalle3', label: 'DALL-E 3', description: 'Chính xác, tự nhiên nhất' },
  { id: 'flux', label: 'Flux.1', description: 'Siêu chân thực' },
  { id: 'sdxl', label: 'SDXL', description: 'Nghệ thuật, sáng tạo' },
];

export default function ModelPicker({ selected, onSelect }: ModelPickerProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">Model AI</label>
      <div className="flex gap-2">
        {MODELS.map((m) => (
          <button
            key={m.id}
            onClick={() => onSelect(m.id)}
            className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
              selected === m.id
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
            }`}
          >
            <div>{m.label}</div>
            <div className="text-gray-400 font-normal">{m.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
