# PPT-AI-App Specification

## Project Overview
- **Name:** PPT-AI-App
- **Type:** Windows Desktop Application (Electron)
- **Goal:** AI-powered PPT creation and editing tool

## Architecture
```
┌─────────────────────────────────────────┐
│           Electron (React + TS)          │
├─────────────────────────────────────────┤
│  UI: Two-panel layout (Research/Edit)   │
│  - Left: Research space (NotebookLM style)│
│  - Right: Editor space (PPT editing)   │
├─────────────────────────────────────────┤
│  Backend: Node.js main process          │
│  - LLM API handler (OpenAI compatible) │
│  - pptx generation (PptxGenJS)         │
│  - File system operations               │
│  - Config management (config.json)       │
└─────────────────────────────────────────┘
```

## Core Features

### Research Space (Left Panel)
1. Content collection (text, URL, file upload)
2. Subject/topic organization (folders, tags)
3. LLM summarization
4. Research results storage

### Editor Space (Right Panel)
1. PPT generation from research content
2. Template selection (.pptx files)
3. Layout switching per slide
4. Page merging with LLM summarization
5. Text/image/shape editing
6. Save/export as .pptx

### Settings
1. API key input (stored in config.json)
2. Base URL configuration (company endpoint)
3. Model selection (GPT-4, Claude, Gemini)

## Tech Stack
- Electron 28+
- React 18 + TypeScript
- Tailwind CSS
- PptxGenJS (pptx generation)
- electron-store (config persistence)
- electron-builder (Windows .exe)

## UI Layout
```
┌─────────────────────────────────────────────────────┐
│  PPT-AI-App                    [Settings] [─][□][×] │
├────────────────────────┬────────────────────────────┤
│   🔍 Research          │      📊 Editor            │
│  [+ Add Content]       │   [Load Template]         │
│  ┌──────────────────┐  │   ┌────────────────────┐   │
│  │ 📁 Topic A       │  │   │                    │   │
│  │   - Content 1   │  │   │   PPT Preview      │   │
│  │   - Content 2   │  │   │   (Slide thumbnails)│
│  │ 📁 Topic B      │  │   │                    │   │
│  └──────────────────┘  │   └────────────────────┘   │
│  ┌──────────────────┐  │   [Layout▼] [Merge]       │
│  │ LLM Summary     │  │   [Save] [Export]         │
│  └──────────────────┘  │                            │
└────────────────────────┴────────────────────────────┘
[Generate PPT →]                    Status: Ready
```

## Acceptance Criteria
1. App launches without errors on Windows
2. Two-panel UI renders correctly
3. Settings can save/load API key and Base URL
4. Content can be added and organized
5. LLM API calls work with custom endpoint
6. PPT can be generated and saved
7. Template can be loaded and applied
8. Page merging with summarization works
