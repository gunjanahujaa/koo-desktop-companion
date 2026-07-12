const { ipcRenderer } = require("electron");

const buddy = document.getElementById("buddy");

let dragging = false;

let mouseOffsetX = 0;
let mouseOffsetY = 0;

buddy.addEventListener("mousedown", (e) => {

    dragging = true;

    mouseOffsetX = e.offsetX;

    mouseOffsetY = e.offsetY;

});

document.addEventListener("mouseup", () => {

    dragging = false;

});

document.addEventListener("mousemove", (e) => {

    if (!dragging) return;

    ipcRenderer.send(

        "drag-window",

        e.screenX - mouseOffsetX,

        e.screenY - mouseOffsetY

    );

});