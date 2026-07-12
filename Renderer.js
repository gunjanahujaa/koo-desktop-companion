/* ---------- Elements ---------- */

const kooElement = document.getElementById('koo');
const speechBubble = document.getElementById('speech-bubble');
const speechText = document.getElementById('speech-text');
const contextMenu = document.getElementById('context-menu');

/* ---------- Expression Manager ---------- */

const expressions = {
  idle: 'assets/koo_idle.png',
  wave: 'assets/koo_wave.png',
  happy: 'assets/koo_happy.png',
  winking: 'assets/koo_winking.png',
  sleepy: 'assets/koo_sleepy.png',
  thinking: 'assets/koo_thinking.png',
  shy: 'assets/koo_shy.png',
  excited: 'assets/koo_excited.png',
  pouty: 'assets/koo_pouty.png',
};

function setExpression(name) {
  const path = expressions[name];
  if (!path) return;
  kooElement.src = path;
}

/* ---------- Dialogue ---------- */

const dialogueLines = [
  'Yoooo Gunjan 💜',
  'Still coding? 😏',
  'Drink some water.',
  'You got this.',
  'Future AI Engineer loading...',
  'One bug at a time.',
  "Don't skip lunch.",
  "I'm cheering for you.",
  "You've been doing great.",
];

let lastLineIndex = -1;

function getRandomLine() {
  let index = Math.floor(Math.random() * dialogueLines.length);
  if (dialogueLines.length > 1) {
    while (index === lastLineIndex) {
      index = Math.floor(Math.random() * dialogueLines.length);
    }
  }
  lastLineIndex = index;
  return dialogueLines[index];
}

function showLine(text) {
  speechBubble.classList.add('fade-out');

  setTimeout(() => {
    speechText.textContent = text;
    speechBubble.classList.remove('fade-out');
  }, 200);
}

function scheduleNextDialogue() {
  const delay = randomBetween(20000, 35000);
  setTimeout(() => {
    showLine(getRandomLine());
    scheduleNextDialogue();
  }, delay);
}

/* ---------- Helpers ---------- */

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/* ---------- Blinking ---------- */

function scheduleNextBlink() {
  const delay = randomBetween(4000, 9000);
  setTimeout(() => {
    blink();
    scheduleNextBlink();
  }, delay);
}

function blink() {
  setExpression('winking');
  setTimeout(() => {
    setExpression('idle');
  }, 150);
}

/* ---------- Click Interaction ---------- */

function handleClick() {
  kooElement.classList.remove('click-bounce');
  void kooElement.offsetWidth;
  kooElement.classList.add('click-bounce');

  showLine(getRandomLine());
}

kooElement.addEventListener('click', handleClick);

/* ---------- Double Click Interaction ---------- */

let excitedTimeout = null;

function handleDoubleClick() {
  if (excitedTimeout) {
    clearTimeout(excitedTimeout);
  }

  setExpression('excited');

  excitedTimeout = setTimeout(() => {
    setExpression('idle');
    excitedTimeout = null;
  }, 700);
}

kooElement.addEventListener('dblclick', handleDoubleClick);

/* ---------- Right Click Context Menu ---------- */

function openContextMenu(x, y) {
  contextMenu.style.left = `${x}px`;
  contextMenu.style.top = `${y}px`;
  contextMenu.classList.remove('hidden');
}

function closeContextMenu() {
  contextMenu.classList.add('hidden');
}

kooElement.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  openContextMenu(event.offsetX + kooElement.offsetLeft, event.offsetY + kooElement.offsetTop);
});

document.addEventListener('click', (event) => {
  if (!contextMenu.contains(event.target)) {
    closeContextMenu();
  }
});

document.getElementById('menu-statistics').addEventListener('click', () => {
  closeContextMenu();
  showLine('Stats coming soon!');
});

document.getElementById('menu-settings').addEventListener('click', () => {
  closeContextMenu();
  showLine('Settings coming soon!');
});

document.getElementById('menu-sleep').addEventListener('click', async () => {
  closeContextMenu();
  await window.koo.sleepApp();
});

document.getElementById('menu-exit').addEventListener('click', async () => {
  closeContextMenu();
  await window.koo.quitApp();
});

/* ---------- Init ---------- */

setExpression('idle');
showLine(getRandomLine());
scheduleNextDialogue();
scheduleNextBlink();