// Main application
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const audio = document.getElementById('audio');
const controls = document.getElementById('controls');

// UI Elements
const btnFile = document.getElementById('btn-file');
const btnMic = document.getElementById('btn-mic');
const fileInput = document.getElementById('audio-file');
const fileInputGroup = document.getElementById('file-input-group');
const modeSelect = document.getElementById('mode-select');
const themeSelect = document.getElementById('theme-select');
const sensitivityInput = document.getElementById('sensitivity');

// State
let currentMode = 'bars';
let currentTheme = 'neon';
let animationId = null;

// Resize canvas
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Animation loop
function animate() {
  const frequencyData = audioAnalyzer.getFrequencyData();
  const waveformData = audioAnalyzer.getWaveformData();
  
  // Call current visualizer
  if (currentMode === 'wave') {
    visualizers[currentMode](ctx, canvas.width, canvas.height, frequencyData, currentTheme, waveformData);
  } else {
    visualizers[currentMode](ctx, canvas.width, canvas.height, frequencyData, currentTheme);
  }
  
  animationId = requestAnimationFrame(animate);
}

// Start animation
function start() {
  if (!animationId) {
    animate();
  }
}

// File input handler
fileInput.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (file) {
    const url = URL.createObjectURL(file);
    audio.src = url;
    
    await audioAnalyzer.init();
    await audioAnalyzer.connectAudio(audio);
    
    audio.play();
    start();
  }
});

// Audio play/pause
audio.addEventListener('play', () => {
  audioAnalyzer.resume();
  start();
});

// Source buttons
btnFile.addEventListener('click', () => {
  btnFile.classList.add('active');
  btnMic.classList.remove('active');
  fileInputGroup.style.display = 'block';
  
  // If mic was active, we need to reload the page to properly disconnect
  if (audioAnalyzer.isMic) {
    location.reload();
  }
});

btnMic.addEventListener('click', async () => {
  btnMic.classList.add('active');
  btnFile.classList.remove('active');
  fileInputGroup.style.display = 'none';
  
  const success = await audioAnalyzer.connectMicrophone();
  if (success) {
    start();
  } else {
    alert('Could not access microphone. Please allow microphone access.');
    btnFile.click();
  }
});

// Mode select
modeSelect.addEventListener('change', (e) => {
  currentMode = e.target.value;
});

// Theme select
themeSelect.addEventListener('change', (e) => {
  currentTheme = e.target.value;
});

// Sensitivity
sensitivityInput.addEventListener('input', (e) => {
  audioAnalyzer.setSensitivity(parseFloat(e.target.value));
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  switch (e.key.toLowerCase()) {
    case ' ':
      e.preventDefault();
      if (audio.paused) {
        audio.play();
      } else {
        audio.pause();
      }
      break;
    case 'h':
      controls.classList.toggle('hidden');
      break;
    case 'f':
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        document.documentElement.requestFullscreen();
      }
      break;
    case '1':
      modeSelect.value = 'bars';
      currentMode = 'bars';
      break;
    case '2':
      modeSelect.value = 'wave';
      currentMode = 'wave';
      break;
    case '3':
      modeSelect.value = 'radial';
      currentMode = 'radial';
      break;
    case '4':
      modeSelect.value = 'particles';
      currentMode = 'particles';
      break;
  }
});

// Initialize with static visualization
ctx.fillStyle = THEMES[currentTheme].background;
ctx.fillRect(0, 0, canvas.width, canvas.height);

// Draw initial message
ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
ctx.font = '24px system-ui';
ctx.textAlign = 'center';
ctx.fillText('Upload an audio file or enable microphone to start', canvas.width / 2, canvas.height / 2);

// Start idle animation
start();
