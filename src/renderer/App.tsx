import React, { useState, useEffect } from 'react';
import ResearchPanel from './components/ResearchPanel';
import EditorPanel from './components/EditorPanel';
import SettingsModal from './components/SettingsModal';

interface Settings {
  apiKey: string;
  baseUrl: string;
  model: string;
}

interface Content {
  id: string;
  title: string;
  text: string;
  topic: string;
  summary?: string;
}

declare global {
  interface Window {
    electronAPI: {
      settings: {
        get: () => Promise<Settings>;
        set: (key: string, value: string) => Promise<boolean>;
      };
      llm: {
        call: (config: any, prompt: string) => Promise<any>;
      };
      ppt: {
        generate: (params: any) => Promise<any>;
      };
      dialog: {
        save: (defaultName: string) => Promise<any>;
      };
      file: {
        write: (filePath: string, buffer: ArrayBuffer) => Promise<boolean>;
        loadTemplate: () => Promise<string | null>;
      };
    };
  }
}

function App() {
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState<Settings>({ apiKey: '', baseUrl: '', model: 'gpt-4' });
  const [contents, setContents] = useState<Content[]>([]);
  const [selectedContent, setSelectedContent] = useState<Content[]>([]);
  const [pptSlides, setPptSlides] = useState<any[]>([]);
  const [pptTitle, setPptTitle] = useState('새 프레젠테이션');
  const [status, setStatus] = useState('Ready');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    if (window.electronAPI) {
      const s = await window.electronAPI.settings.get();
      setSettings(s);
    }
  };

  const handleSettingsSave = async (newSettings: Settings) => {
    if (window.electronAPI) {
      await window.electronAPI.settings.set('apiKey', newSettings.apiKey);
      await window.electronAPI.settings.set('baseUrl', newSettings.baseUrl);
      await window.electronAPI.settings.set('model', newSettings.model);
      setSettings(newSettings);
    }
    setShowSettings(false);
  };

  const handleAddContent = (content: Content) => {
    setContents([...contents, content]);
  };

  const handleSummarize = async (content: Content) => {
    if (!settings.apiKey || !settings.baseUrl) {
      setStatus('설정을 확인해 주세요');
      return;
    }

    setStatus('요약 중...');
    try {
      const prompt = `다음 내용을 요약해줘:\n\n${content.text}`;
      const result = await window.electronAPI.llm.call(
        { apiKey: settings.apiKey, baseUrl: settings.baseUrl, model: settings.model },
        prompt
      );
      
      if (result.success) {
        const updated = contents.map(c => 
          c.id === content.id ? { ...c, summary: result.data } : c
        );
        setContents(updated);
        setStatus('요약 완료');
      } else {
        setStatus(`오류: ${result.error}`);
      }
    } catch (e: any) {
      setStatus(`오류: ${e.message}`);
    }
  };

  const handleGeneratePPT = async () => {
    if (selectedContent.length === 0) {
      setStatus('선택된 콘텐츠가 없습니다');
      return;
    }

    setStatus('PPT 생성 중...');
    try {
      const slides = selectedContent.map(c => ({
        title: c.title,
        content: c.summary ? [c.summary] : [c.text],
        layout: 'default'
      }));

      const result = await window.electronAPI.ppt.generate({
        title: pptTitle,
        slides
      });

      if (result.success) {
        const dialogResult = await window.electronAPI.dialog.save(`${pptTitle}.pptx`);
        if (!dialogResult.canceled && dialogResult.filePath) {
          await window.electronAPI.file.write(dialogResult.filePath, result.data);
          setStatus('PPT 저장 완료');
        }
      } else {
        setStatus(`오류: ${result.error}`);
      }
    } catch (e: any) {
      setStatus(`오류: ${e.message}`);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b px-4 py-2 flex justify-between items-center">
        <h1 className="text-lg font-bold">PPT-AI-App</h1>
        <button 
          onClick={() => setShowSettings(true)}
          className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          ⚙️ 설정
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Research Panel */}
        <div className="w-1/2 border-r bg-white">
          <ResearchPanel
            contents={contents}
            selectedContent={selectedContent}
            onAddContent={handleAddContent}
            onSelectContent={setSelectedContent}
            onSummarize={handleSummarize}
          />
        </div>

        {/* Editor Panel */}
        <div className="w-1/2 bg-white">
          <EditorPanel
            slides={pptSlides}
            title={pptTitle}
            onTitleChange={setPptTitle}
            onSlidesChange={setPptSlides}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t p-3 flex justify-between items-center">
        <button
          onClick={handleGeneratePPT}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 font-medium"
        >
          Research → PPT 생성
        </button>
        <span className="text-sm text-gray-600">Status: {status}</span>
      </footer>

      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal
          settings={settings}
          onSave={handleSettingsSave}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}

export default App;
