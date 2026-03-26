# PPT-AI-App

AI-powered PPT creation and editing tool for Windows.

## Features

- 🔍 **Research Space**: Collect content, organize by topic, summarize with LLM
- 📊 **Editor Space**: Create PPT, apply templates, edit slides
- 🔗 **LLM Integration**: Connect to Azure AI, OpenAI, Claude, Gemini (custom Base URL)
- ⚙️ **Settings**: API key and Base URL stored in config.json

## Installation & Build

### Prerequisites
- Node.js 18+
- npm or yarn

### Install Dependencies
```bash
npm install
# If npm has permission issues, use:
npm install --cache /tmp/npm-cache
```

### Development Mode
```bash
npm run dev
```

### Build for Windows
```bash
npm run dist
```
This will create an exe installer in the `release` folder.

## Usage

1. **Launch the app**
2. **Configure Settings**: Click ⚙️ to enter your API key and Base URL
3. **Add Content**: In Research space, add your source materials
4. **Summarize**: Use LLM to summarize content
5. **Generate PPT**: Select content and click "Research → PPT 생성"
6. **Save**: Export as .pptx file

## Tech Stack

- Electron 28
- React 18 + TypeScript
- Tailwind CSS
- PptxGenJS (PPT generation)
- electron-store (settings persistence)
- OpenAI SDK (LLM integration)

## License

MIT
