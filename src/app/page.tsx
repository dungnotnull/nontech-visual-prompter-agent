'use client';

import { useState, useCallback } from 'react';
import SketchCanvas from '@/components/SketchCanvas';
import StylePicker from '@/components/StylePicker';
import TextInput from '@/components/TextInput';
import ModelPicker from '@/components/ModelPicker';
import ImageGrid from '@/components/ImageGrid';
import PromptReveal from '@/components/PromptReveal';
import RefinementOptions from '@/components/RefinementOptions';
import ActionBar from '@/components/ActionBar';
import type { AddedTerm } from '@/types';
import {
  saveFeedback,
  saveSession,
} from '@/agents/user-learning/preferences';

interface Variation {
  label: string;
  full_prompt: string;
  lighting: string;
  quality_markers: string;
  composition: string;
}

interface ImageResult {
  url: string;
  prompt: string;
  model: 'dalle3' | 'flux' | 'sdxl' | 'midjourney';
  variation_label: string;
}

interface GenerationResponse {
  domain: string;
  qualityScore: number;
  prompt: {
    full_prompt: string;
    subject: string;
    style: string;
    composition: string;
    lighting: string;
    color_grading: string;
    quality_markers: string;
    negative_prompt: string;
    cultural_additions: string | null;
    explanation_vi: string;
    added_terms: AddedTerm[];
    recommended_aspect_ratio: string;
  };
  variations: Variation[];
  formattedPrompts: string[];
  images: ImageResult[];
  culturalContext: string | null;
  selectedStyle: {
    id: string;
    name: string;
    name_en: string;
    aspect_ratio: string;
  };
  sketchAnalysis: unknown;
}

export default function Home() {
  const [userText, setUserText] = useState('');
  const [styleId, setStyleId] = useState('shopee_product');
  const [model, setModel] = useState('dalle3');
  const [sketchBase64, setSketchBase64] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerationResponse | null>(null);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [promptExpanded, setPromptExpanded] = useState(false);
  const [liked, setLiked] = useState<boolean | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = useCallback(async () => {
    if (!userText.trim()) return;

    setLoading(true);
    setResult(null);
    setSelectedImage(null);
    setLiked(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userText: userText.trim(),
          stylePresetId: styleId,
          targetModel: model,
          sketchImageBase64: sketchBase64 || undefined,
          sketchWidth: 800,
          sketchHeight: 600,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Generation failed');
      }

      setResult(data);
      saveSession(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      setResult({
        domain: '',
        qualityScore: 0,
        prompt: {
          full_prompt: '',
          subject: '',
          style: '',
          composition: '',
          lighting: '',
          color_grading: '',
          quality_markers: '',
          negative_prompt: '',
          cultural_additions: null,
          explanation_vi: `Lỗi: ${msg}`,
          added_terms: [],
          recommended_aspect_ratio: '1:1',
        },
        variations: [],
        formattedPrompts: [],
        images: [],
        culturalContext: null,
        selectedStyle: { id: '', name: '', name_en: '', aspect_ratio: '1:1' },
        sketchAnalysis: null,
      });
    } finally {
      setLoading(false);
    }
  }, [userText, styleId, model, sketchBase64]);

  const handleRefine = useCallback(
    async (action: string) => {
      if (!result?.prompt) return;

      setLoading(true);
      try {
        const res = await fetch('/api/refine', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: result.prompt, action }),
        });

        const data = await res.json();

        if (res.ok && data.refined_prompt) {
          handleGenerate();
        }
      } catch {
        setLoading(false);
      }
    },
    [result, handleGenerate],
  );

  const handleLike = useCallback(() => {
    setLiked(true);
    saveFeedback('liked');
  }, []);

  const handleDislike = useCallback(() => {
    setLiked(false);
    saveFeedback('disliked');
  }, []);

  const handleCopyPrompt = useCallback(async () => {
    if (!result?.prompt?.full_prompt) return;
    try {
      await navigator.clipboard.writeText(result.prompt.full_prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [result]);

  const handleDownload = useCallback(() => {
    if (selectedImage === null || !result?.images[selectedImage]?.url) return;
    const img = result.images[selectedImage]!;
    const a = document.createElement('a');
    a.href = img.url;
    a.download = `generated-${Date.now()}.png`;
    a.click();
  }, [result, selectedImage]);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold text-gray-900">
            🎨 Visual Prompter Agent
          </h1>
          <p className="text-sm text-gray-500">
            Vẽ phác thảo + vài chữ = Ảnh chuyên nghiệp. Không cần biết thiết kế.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4 bg-white rounded-xl p-5 shadow-sm border border-gray-200">
            <SketchCanvas onSketchChange={setSketchBase64} />
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 space-y-4">
              <TextInput
                value={userText}
                onChange={setUserText}
                onSubmit={handleGenerate}
                loading={loading}
                disabled={loading}
              />
              <StylePicker selectedId={styleId} onSelect={setStyleId} />
              <ModelPicker selected={model} onSelect={setModel} />
            </div>
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
              <PromptReveal
                prompt={result.prompt.full_prompt}
                userText={userText}
                explanationVi={result.prompt.explanation_vi}
                addedTerms={result.prompt.added_terms}
                isExpanded={promptExpanded}
                onToggle={() => setPromptExpanded(!promptExpanded)}
              />
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
              <ImageGrid
                images={result.images}
                selectedIndex={selectedImage}
                onSelect={setSelectedImage}
                loading={loading}
              />
            </div>

            {result.images.length > 0 && (
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 space-y-4">
                <RefinementOptions onRefine={handleRefine} loading={loading} />
                <ActionBar
                  onDownload={handleDownload}
                  onCopyPrompt={handleCopyPrompt}
                  onLike={handleLike}
                  onDislike={handleDislike}
                  showDownload={selectedImage !== null}
                  showCopy={!!result.prompt.full_prompt}
                  liked={liked}
                  copied={copied}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
