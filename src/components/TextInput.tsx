'use client';

interface TextInputProps {
  value: string;
  onChange: (text: string) => void;
  onSubmit: () => void;
  loading: boolean;
  disabled: boolean;
}

export default function TextInput({
  value,
  onChange,
  onSubmit,
  loading,
  disabled,
}: TextInputProps) {
  return (
    <div className="space-y-2">
      <label htmlFor="userDescription" className="text-sm font-medium text-gray-700">
        Mô tả ý tưởng của bạn
      </label>
      <div className="flex gap-2">
        <input
          id="userDescription"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              onSubmit();
            }
          }}
          placeholder="Mô tả bằng vài chữ... (VD: quảng cáo nước uống mùa hè)"
          disabled={disabled}
          className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
        />
        <button
          onClick={onSubmit}
          disabled={disabled || loading || !value.trim()}
          className="px-6 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
        >
          {loading ? (
            <span className="flex items-center gap-1">
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Đang tạo...
            </span>
          ) : (
            'Tạo ảnh ✨'
          )}
        </button>
      </div>
      <p className="text-xs text-gray-400">
        Bạn có thể viết tiếng Việt hoặc tiếng Anh. Càng chi tiết, ảnh càng đẹp.
      </p>
    </div>
  );
}
