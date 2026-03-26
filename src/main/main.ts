import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';
import Store from 'electron-store';
import { generatePPT, GeneratePPTParams } from './pptGenerator';
import { callLLM, LLMConfig } from './llmHandler';

// Initialize store for settings
const store = new Store({
  name: 'config',
  defaults: {
    apiKey: '',
    baseUrl: '',
    model: 'gpt-4'
  }
});

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    frame: true,
    title: 'PPT-AI-App'
  });

  // Load the app
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers

// Settings
ipcMain.handle('settings:get', () => {
  return store.store;
});

ipcMain.handle('settings:set', (_, key: string, value: string) => {
  store.set(key, value);
  return true;
});

// LLM API
ipcMain.handle('llm:call', async (_, config: LLMConfig, prompt: string) => {
  try {
    const result = await callLLM(config, prompt);
    return { success: true, data: result };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});

// PPT Generation
ipcMain.handle('ppt:generate', async (_, params: GeneratePPTParams) => {
  try {
    const buffer = await generatePPT(params);
    return { success: true, data: buffer };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});

// Save file dialog
ipcMain.handle('dialog:save', async (_, defaultName: string) => {
  const result = await dialog.showSaveDialog(mainWindow!, {
    defaultPath: defaultName,
    filters: [{ name: 'PowerPoint', extensions: ['pptx'] }]
  });
  return result;
});

// Write file
ipcMain.handle('file:write', async (_, filePath: string, buffer: ArrayBuffer) => {
  const fs = require('fs');
  fs.writeFileSync(filePath, Buffer.from(buffer));
  return true;
});

// Load template
ipcMain.handle('file:loadTemplate', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    filters: [{ name: 'PowerPoint', extensions: ['pptx'] }],
    properties: ['openFile']
  });
  if (result.canceled || result.filePaths.length === 0) {
    return null;
  }
  const fs = require('fs');
  const buffer = fs.readFileSync(result.filePaths[0]);
  return buffer.toString('base64');
});
