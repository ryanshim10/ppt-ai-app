import React, { useState } from 'react';

interface Slide {
  id: string;
  title: string;
  content: string[];
  layout: string;
}

interface Props {
  slides: Slide[];
  title: string;
  onTitleChange: (title: string) => void;
  onSlidesChange: (slides: Slide[]) => void;
}

export default function EditorPanel({ slides, title, onTitleChange, onSlidesChange }: Props) {
  const [selectedSlide, setSelectedSlide] = useState<number | null>(null);
  const [templateBase64, setTemplateBase64] = useState<string | null>(null);

  const handleLoadTemplate = async () => {
    if (window.electronAPI) {
      const base64 = await window.electronAPI.file.loadTemplate();
      if (base64) {
        setTemplateBase64(base64);
      }
    }
  };

  const layouts = [
    { id: 'title', name: '제목 슬라이드' },
    { id: 'content', name: '본문 슬라이드' },
    { id: 'two-column', name: '2단 레이아웃' },
    { id: 'image', name: '이미지 포함' }
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b">
        <h2 className="text-lg font-semibold">📊 편집 공간</h2>
      </div>

      {/* Template & Layout */}
      <div className="p-3 border-b flex gap-2">
        <button
          onClick={handleLoadTemplate}
          className="px-2 py-1 border rounded text-sm hover:bg-gray-50"
        >
          📂 템플릿 선택
        </button>
        <select className="border rounded px-2 py-1 text-sm">
          <option value="">레이아웃 선택</option>
          {layouts.map(layout => (
            <option key={layout.id} value={layout.id}>{layout.name}</option>
          ))}
        </select>
      </div>

      {/* PPT Preview */}
      <div className="flex-1 overflow-auto p-3">
        {slides.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <p>PPT 생성 버튼을 누르면</p>
              <p>여기에 슬라이드가 표시됩니다</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                onClick={() => setSelectedSlide(index)}
                className={`border rounded p-3 cursor-pointer hover:shadow ${
                  selectedSlide === index ? 'border-blue-500 ring-2 ring-blue-200' : ''
                }`}
              >
                <div className="text-xs text-gray-500 mb-1">Slide {index + 1}</div>
                <div className="font-medium truncate">{slide.title}</div>
                <div className="text-sm text-gray-600 truncate">{slide.content.join(' ')}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="p-3 border-t flex gap-2">
        <button className="px-3 py-1 border rounded text-sm hover:bg-gray-50">
          🔀 페이지 합치기
        </button>
        <button className="px-3 py-1 border rounded text-sm hover:bg-gray-50">
          💾 저장
        </button>
      </div>
    </div>
  );
}
