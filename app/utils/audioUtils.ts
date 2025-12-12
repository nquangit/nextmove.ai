export class AudioRecorder {
  private audioContext: AudioContext | null = null;
  private mediaStream: MediaStream | null = null;
  private processor: ScriptProcessorNode | null = null;
  private analyser: AnalyserNode | null = null;
  private onAudioData: (base64Data: string) => void;
  private onVolume?: (level: number) => void;
  private animationFrameId: number | null = null;

  constructor(onAudioData: (base64Data: string) => void, onVolume?: (level: number) => void) {
    this.onAudioData = onAudioData;
    this.onVolume = onVolume;
  }

  async start() {
    this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({
      sampleRate: 16000, 
    });

    this.mediaStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        channelCount: 1,
        sampleRate: 16000,
      },
    });

    if (!this.audioContext) return;

    const source = this.audioContext.createMediaStreamSource(this.mediaStream);
    this.processor = this.audioContext.createScriptProcessor(4096, 1, 1);
    
    // Setup Analyser for visualization
    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 256;
    this.analyser.smoothingTimeConstant = 0.5;

    // Connect: Source -> Analyser -> Processor -> Destination
    // Note: Processor needs to be connected to destination to run
    source.connect(this.analyser);
    this.analyser.connect(this.processor);
    this.processor.connect(this.audioContext.destination);

    this.processor.onaudioprocess = (e) => {
      const inputData = e.inputBuffer.getChannelData(0);
      this.processAudio(inputData);
    };

    if (this.onVolume) {
        this.monitorVolume();
    }
  }

  private monitorVolume() {
    if (!this.analyser) return;
    const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    
    const update = () => {
      if (!this.analyser || !this.audioContext) return;
      
      this.analyser.getByteFrequencyData(dataArray);
      
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) {
        sum += dataArray[i];
      }
      const average = sum / dataArray.length;
      const normalizedVolume = Math.min(1, (average / 128) * 1.5); // Boost avg volume a bit
      
      this.onVolume?.(normalizedVolume);
      this.animationFrameId = requestAnimationFrame(update);
    };
    
    this.animationFrameId = requestAnimationFrame(update);
  }

  private processAudio(inputData: Float32Array) {
    // Convert Float32 to Int16 PCM
    const buffer = new ArrayBuffer(inputData.length * 2);
    const view = new DataView(buffer);
    for (let i = 0; i < inputData.length; i++) {
      const s = Math.max(-1, Math.min(1, inputData[i]));
      view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
    
    // Convert to base64
    const base64 = this.arrayBufferToBase64(buffer);
    this.onAudioData(base64);
  }

  private arrayBufferToBase64(buffer: ArrayBuffer) {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  }

  stop() {
    if (this.animationFrameId) {
        cancelAnimationFrame(this.animationFrameId);
        this.animationFrameId = null;
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
      this.mediaStream = null;
    }
    if (this.processor) {
      this.processor.disconnect();
      this.processor = null;
    }
    if (this.analyser) {
        this.analyser.disconnect();
        this.analyser = null;
    }
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }
}

export class AudioStreamer {
  private audioContext: AudioContext;
  private analyser: AnalyserNode;
  private audioQueue: string[] = [];
  private isPlaying = false;
  private scheduledTime = 0;
  private onVolume?: (level: number) => void;
  private animationFrameId: number | null = null;

  constructor(onVolume?: (level: number) => void) {
    this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({
      sampleRate: 24000,
    });
    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 256; // Smaller FFT size for faster reaction
    this.analyser.smoothingTimeConstant = 0.5;
    this.analyser.connect(this.audioContext.destination);
    this.onVolume = onVolume;

    if (onVolume) {
      this.monitorVolume();
    }
  }

  private monitorVolume() {
    const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    
    const update = () => {
      if (!this.audioContext) return;
      
      this.analyser.getByteFrequencyData(dataArray);
      
      // Calculate average volume from frequency data
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) {
        sum += dataArray[i];
      }
      const average = sum / dataArray.length;
      const normalizedVolume = average / 255;
      
      this.onVolume?.(normalizedVolume);
      this.animationFrameId = requestAnimationFrame(update);
    };
    
    this.animationFrameId = requestAnimationFrame(update);
  }

  async addAudioChunk(base64Data: string) {
    const binaryString = window.atob(base64Data);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    
    // Int16 to Float32
    const int16Data = new Int16Array(bytes.buffer);
    const float32Data = new Float32Array(int16Data.length);
    for (let i = 0; i < int16Data.length; i++) {
      float32Data[i] = int16Data[i] / 32768.0;
    }

    const audioBuffer = this.audioContext.createBuffer(1, float32Data.length, 24000);
    audioBuffer.getChannelData(0).set(float32Data);

    const source = this.audioContext.createBufferSource();
    source.buffer = audioBuffer;
    // Connect source -> Analyser -> Destination
    source.connect(this.analyser);
    // analyser already connected to destination in constructor

    const currentTime = this.audioContext.currentTime;
    if (this.scheduledTime < currentTime) {
      this.scheduledTime = currentTime;
    }

    source.start(this.scheduledTime);
    this.scheduledTime += audioBuffer.duration;
  }

  stop() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    this.audioContext.close();
    // Re-create context for next time
    this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({
      sampleRate: 24000,
    });
    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 256;
    this.analyser.connect(this.audioContext.destination);
    this.scheduledTime = 0;
    
    if (this.onVolume) {
      this.monitorVolume();
    }
  }

  // Clear the audio queue and reset scheduling for interruption handling
  clearQueue() {
    this.audioQueue = [];
    // Reset scheduled time to now to stop playing any scheduled audio
    this.scheduledTime = this.audioContext.currentTime;
    console.log('Audio queue cleared for interruption');
  }
}
