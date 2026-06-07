import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Visual Prompter Agent — Trợ lý Prompt AI Nghệ Thuật',
    template: '%s | Visual Prompter Agent',
  },
  description:
    'Trợ lý biến ý tưởng vẽ thô thành Prompt nghệ thuật cho Midjourney, DALL-E 3, Stable Diffusion và Flux. Vẽ phác thảo + vài chữ = Ảnh chuyên nghiệp.',
  keywords: [
    'AI prompt generator',
    'image generation',
    'prompt engineering',
    'DALL-E 3',
    'Midjourney',
    'Stable Diffusion',
    'Flux',
    'Vietnamese',
    'product photography',
    'sketch to image',
    'AI art',
  ],
  authors: [{ name: 'nontech-visual-prompter-agent' }],
  creator: 'nontech-visual-prompter-agent',
  publisher: 'nontech-visual-prompter-agent',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: 'Visual Prompter Agent',
    title: 'Visual Prompter Agent — Trợ lý Prompt AI Nghệ Thuật',
    description:
      'Vẽ phác thảo + vài chữ = Ảnh chuyên nghiệp. Không cần biết thiết kế. Hỗ trợ DALL-E 3, Flux, SDXL, Midjourney.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Visual Prompter Agent — Trợ lý Prompt AI Nghệ Thuật',
    description:
      'Vẽ phác thảo + vài chữ = Ảnh chuyên nghiệp. Không cần biết thiết kế.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
