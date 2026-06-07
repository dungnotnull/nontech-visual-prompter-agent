import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 max-w-md w-full text-center space-y-4">
        <div className="text-4xl">🔍</div>
        <h1 className="text-xl font-bold text-gray-900">Không tìm thấy</h1>
        <p className="text-sm text-gray-600">Trang bạn tìm không tồn tại.</p>
        <Link
          href="/"
          className="inline-block px-6 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
        >
          Về trang chủ
        </Link>
      </div>
    </main>
  );
}
