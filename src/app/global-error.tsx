'use client';

export default function GlobalErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="vi">
      <body className="bg-gray-50">
        <main className="min-h-screen flex items-center justify-center p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 max-w-md w-full text-center space-y-4">
            <div className="text-4xl">🔧</div>
            <h1 className="text-xl font-bold text-gray-900">Lỗi hệ thống</h1>
            <p className="text-sm text-gray-600">
              {error.message || 'Đã xảy ra lỗi không mong muốn.'}
            </p>
            <button
              onClick={reset}
              className="px-6 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Tải lại trang
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
