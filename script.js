const card = document.querySelector("#christmasCard");
const wrap = document.querySelector(".card-wrap");

wrap.addEventListener("pointermove", (event) => {
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  const rotateY = (x - 0.5) * 12;
  const rotateX = (0.5 - y) * 10;

  card.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
  card.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
  card.style.setProperty("--shine", "1");
});

wrap.addEventListener("pointerleave", () => {
  card.style.setProperty("--rx", "0deg");
  card.style.setProperty("--ry", "0deg");
  card.style.setProperty("--shine", "0");
});

const soundToggle = document.querySelector("#soundToggle");
let audioContext;
let ambientNodes = [];

function stopAmbient() {
  ambientNodes.forEach((node) => {
    try { node.stop(); } catch {}
  });
  ambientNodes = [];
  if (audioContext) {
    audioContext.close();
    audioContext = null;
  }
}

function playAmbient() {
  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const master = audioContext.createGain();
  master.gain.value = 0.025;
  master.connect(audioContext.destination);

  [261.63, 329.63, 392].forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = index === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;
    gain.gain.value = 0.32;
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start();
    ambientNodes.push(oscillator);
  });
}

soundToggle.addEventListener("click", () => {
  const isPlaying = soundToggle.getAttribute("aria-pressed") === "true";
  if (isPlaying) {
    stopAmbient();
    soundToggle.setAttribute("aria-pressed", "false");
  } else {
    playAmbient();
    soundToggle.setAttribute("aria-pressed", "true");
  }
});
