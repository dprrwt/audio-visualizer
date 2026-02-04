# 🎵 Audio Visualizer

An immersive audio visualizer that reacts to music in real-time using the WebAudio API.

**[Live Demo →](https://dprrwt.github.io/audio-visualizer)**

![Audio Visualizer](https://via.placeholder.com/800x400/0a0a0f/6366f1?text=Audio+Visualizer)

## Features

- 🎤 **Microphone input** — Visualize ambient sound
- 📁 **File upload** — Play your own music
- 🎨 **4 Visualization modes:**
  - Bars (classic EQ style)
  - Wave (smooth waveform)
  - Radial (circular frequency display)
  - Particles (reactive particle system)
- 🌈 **5 Color themes:** Neon, Sunset, Ocean, Fire, Mono
- ⚡ **No dependencies** — Pure vanilla JS
- 📱 **Responsive** — Works on all screen sizes

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Play/Pause |
| `H` | Hide/Show controls |
| `F` | Toggle fullscreen |
| `1-4` | Switch visualization mode |

## Tech Stack

- HTML5 Canvas
- WebAudio API
- Vanilla JavaScript
- Zero dependencies

## Local Development

```bash
# Clone the repo
git clone https://github.com/dprrwt/audio-visualizer.git
cd audio-visualizer

# Serve locally (any static server)
npx serve .
# or
python -m http.server 8000
```

## How It Works

1. **Audio Analysis**: WebAudio API's `AnalyserNode` extracts frequency data from the audio source
2. **Visualization**: Canvas renders visual representation of the frequency data
3. **Reactivity**: Different modes interpret the data differently (bars, waves, radial, particles)

## Browser Support

Works in all modern browsers that support:
- WebAudio API
- Canvas 2D
- getUserMedia (for microphone)

## License

MIT © [dprrwt](https://dprrwt.me)

---

Part of the [dprrwt.me](https://dprrwt.me) portfolio — Exhibitions
