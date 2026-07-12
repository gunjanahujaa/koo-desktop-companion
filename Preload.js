const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('koo', {
  quitApp: () => ipcRenderer.invoke('app:quit'),
  sleepApp: () => ipcRenderer.invoke('app:sleep'),
});