// Audio analyzer class
class AudioAnalyzer {
  constructor() {
    this.audioContext = null;
    this.analyser = null;
    this.source = null;
    this.dataArray = null;
    this.waveformArray = null;
    this.isPlaying = false;
    this.isMic = false;
    this.sensitivity = 1;
  }

  async init() {
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 512;
    this.analyser.smoothingTimeConstant = 0.8;
    
    const bufferLength = this.analyser.frequencyBinCount;
    this.dataArray = new Uint8Array(bufferLength);
    this.waveformArray = new Uint8Array(bufferLength);
  }

  async connectAudio(audioElement) {
    if (!this.audioContext) await this.init();
    
    // Disconnect previous source
    if (this.source) {
      this.source.disconnect();
    }
    
    this.isMic = false;
    this.source = this.audioContext.createMediaElementSource(audioElement);
    this.source.connect(this.analyser);
    this.analyser.connect(this.audioContext.destination);
    this.isPlaying = true;
  }

  async connectMicrophone() {
    if (!this.audioContext) await this.init();
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Disconnect previous source
      if (this.source) {
        this.source.disconnect();
      }
      
      this.isMic = true;
      this.source = this.audioContext.createMediaStreamSource(stream);
      this.source.connect(this.analyser);
      // Don't connect to destination for mic (would cause feedback)
      this.isPlaying = true;
      
      return true;
    } catch (err) {
      console.error('Microphone access denied:', err);
      return false;
    }
  }

  getFrequencyData() {
    if (!this.analyser) return new Uint8Array(256).fill(0);
    
    this.analyser.getByteFrequencyData(this.dataArray);
    
    // Apply sensitivity
    if (this.sensitivity !== 1) {
      const adjusted = new Uint8Array(this.dataArray.length);
      for (let i = 0; i < this.dataArray.length; i++) {
        adjusted[i] = Math.min(255, this.dataArray[i] * this.sensitivity);
      }
      return adjusted;
    }
    
    return this.dataArray;
  }

  getWaveformData() {
    if (!this.analyser) return new Uint8Array(256).fill(128);
    
    this.analyser.getByteTimeDomainData(this.waveformArray);
    return this.waveformArray;
  }

  getAverageFrequency() {
    const data = this.getFrequencyData();
    let sum = 0;
    for (let i = 0; i < data.length; i++) {
      sum += data[i];
    }
    return sum / data.length;
  }

  getBassLevel() {
    const data = this.getFrequencyData();
    let sum = 0;
    const bassRange = Math.floor(data.length * 0.1); // First 10% is bass
    for (let i = 0; i < bassRange; i++) {
      sum += data[i];
    }
    return sum / bassRange;
  }

  getTrebleLevel() {
    const data = this.getFrequencyData();
    let sum = 0;
    const trebleStart = Math.floor(data.length * 0.7); // Last 30% is treble
    for (let i = trebleStart; i < data.length; i++) {
      sum += data[i];
    }
    return sum / (data.length - trebleStart);
  }

  setSensitivity(value) {
    this.sensitivity = value;
  }

  resume() {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
  }
}

// Global instance
const audioAnalyzer = new AudioAnalyzer();
