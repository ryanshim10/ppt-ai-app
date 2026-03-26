import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  settings: {
    get: () => ipcRenderer.invoke('settings:get'),
    set: (key: string, value: string) => ipcRenderer.invoke('settings:set', key, value)
  },
  llm: {
    call: (config: any, prompt: string) => ipcRenderer.invoke('llm:call', config, prompt)
  },
  ppt: {
    generate: (params: any) => ipcRenderer.invoke('ppt:generate', params)
  },
  dialog: {
    save: (defaultName: string) => ipcRenderer.invoke('dialog:save', defaultName)
  },
  file: {
    write: (filePath: string, buffer: ArrayBuffer) => ipcRenderer.invoke('file:write', filePath, buffer),
    loadTemplate: () => ipcRenderer.invoke('file:loadTemplate')
  }
});
