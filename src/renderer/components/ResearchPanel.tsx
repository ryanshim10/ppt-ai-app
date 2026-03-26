import React, { useState } from 'react';

interface Content {
  id: string;
  title: string;
  text: string;
  topic: string;
  summary?: string;
}

interface Props {
  contents: Content[];
  selectedContent: Content[];
  onAddContent: (content: Content) => void;
  onSelectContent: (contents: Content[]) => void;
  onSummarize: (content: Content) => void;
}

export default function ResearchPanel({ 
  contents, 
  selectedContent, 
  onAddContent, 
  onSelectContent,
  onSummarize 
}: Props) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newContent, setNewContent] = useState({ title: '', text: '', topic: '일반' });
  const [activeTab, setActiveTab] = useState<'list' | 'summary'>('list');

  const handleAdd = () => {
    if (!newContent.title || !newContent.text) return;
    onAddContent({
      id: Date.now().toString(),
      ...newContent
    });
    setNewContent({ title: '', text: '', topic: '일반' });
    setShowAddForm(false);
  };

  const toggleSelect = (content: Content) => {
    const isSelected = selectedContent.some(c => c.id === content.id);
    if (isSelected) {
      onSelectContent(selectedContent.filter(c => c.id !== content.id));
    } else {
      onSelectContent([...selectedContent, content]);
    }
  };

  const topics = [...new Set(contents.map(c => c.topic))];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b flex justify-between items-center">
        <h2 className="text-lg font-semibold">🔍 리서치 공간</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-2 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
        >
          + 새 글감
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b">
        <button
          onClick={() => setActiveTab('list')}
          className={`px-4 py-2 ${activeTab === 'list' ? 'border-b-2 border-blue-500' : ''}`}
        >
          글감 목록
        </button>
        <button
          onClick={() => setActiveTab('summary')}
          className={`px-4 py-2 ${activeTab === 'summary' ? 'border-b-2 border-blue-500' : ''}`}
        >
          요약 결과
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-3">
        {activeTab === 'list' ? (
          <>
            {topics.map(topic => (
              <div key={topic} className="mb-4">
                <h3 className="font-medium text-gray-700 mb-2">📁 {topic}</h3>
                {contents.filter(c => c.topic === topic).map(content => (
                  <div
                    key={content.id}
                    className={`p-2 mb-2 border rounded cursor-pointer ${
                      selectedContent.some(s => s.id === content.id) 
                        ? 'bg-blue-50 border-blue-500' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => toggleSelect(content)}
                  >
                    <div className="font-medium">{content.title}</div>
                    <div className="text-sm text-gray-500 truncate">{content.text}</div>
                    {content.summary && (
                      <div className="text-xs text-green-600 mt-1">✓ 요약됨</div>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSummarize(content);
                      }}
                      className="text-xs text-blue-500 hover:underline mt-1"
                    >
                      요약하기
                    </button>
                  </div>
                ))}
              </div>
            ))}
            {contents.length === 0 && (
              <p className="text-gray-400 text-center py-4">글감을 추가해 주세요</p>
            )}
          </>
        ) : (
          <div>
            {selectedContent.filter(c => c.summary).map(content => (
              <div key={content.id} className="p-3 border rounded mb-3 bg-gray-50">
                <div className="font-medium mb-2">{content.title}</div>
                <div className="text-sm whitespace-pre-wrap">{content.summary}</div>
              </div>
            ))}
            {selectedContent.filter(c => c.summary).length === 0 && (
              <p className="text-gray-400 text-center py-4">선택한 글감의 요약이 없습니다</p>
            )}
          </div>
        )}
      </div>

      {/* Add Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-lg w-96">
            <h3 className="font-bold mb-3">새 글감 추가</h3>
            <input
              type="text"
              placeholder="제목"
              value={newContent.title}
              onChange={e => setNewContent({ ...newContent, title: e.target.value })}
              className="w-full p-2 border rounded mb-2"
            />
            <input
              type="text"
              placeholder="주제"
              value={newContent.topic}
              onChange={e => setNewContent({ ...newContent, topic: e.target.value })}
              className="w-full p-2 border rounded mb-2"
            />
            <textarea
              placeholder="내용"
              value={newContent.text}
              onChange={e => setNewContent({ ...newContent, text: e.target.value })}
              className="w-full p-2 border rounded mb-2 h-32"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowAddForm(false)}
                className="px-3 py-1 border rounded"
              >
                취소
              </button>
              <button
                onClick={handleAdd}
                className="px-3 py-1 bg-blue-500 text-white rounded"
              >
                추가
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
