const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
    getModules: () => ipcRenderer.invoke("get-modules"),
    buildModules: (modules) => ipcRenderer.send("build-modules", modules),
    onLog: (callback) => ipcRenderer.on("build-log", (_, data) => callback(data))
});