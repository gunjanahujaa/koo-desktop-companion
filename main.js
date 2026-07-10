const { app, BrowserWindow } = require("electron");

function createWindow() {

    const win = new BrowserWindow({

    width:350,
    height:420,

    transparent:true,
    frame:false,
    alwaysOnTop:true,
    skipTaskbar:true,
    resizable:false,
    hasShadow:false,

    webPreferences:{
        nodeIntegration:true,
        contextIsolation:false
    }

});

    win.loadFile("index.html");

    const { screen } = require("electron");

const primaryDisplay = screen.getPrimaryDisplay();

const { width, height } = primaryDisplay.workAreaSize;

win.setPosition(width - 350, height - 420);

}

app.whenReady().then(createWindow);