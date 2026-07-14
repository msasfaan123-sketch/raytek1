let audioCtx = null;
let humOsc = null;
let humGain = null;
let filterNode = null;
let lfoNode = null;
let lfoGainNode = null;
let enabled = false;

function initAudio() {
  if (audioCtx) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  audioCtx = new AudioContextClass();
}

export function startHum(initialFreq = 80, initialLfo = 3) {
  initAudio();
  if (!audioCtx || enabled) return;
  
  try {
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    
    // Deep carrier hum (sawtooth with low-pass filter)
    humOsc = audioCtx.createOscillator();
    humGain = audioCtx.createGain();
    filterNode = audioCtx.createBiquadFilter();
    
    lfoNode = audioCtx.createOscillator();
    lfoGainNode = audioCtx.createGain();
    
    humOsc.type = "sawtooth";
    humOsc.frequency.value = initialFreq;
    
    filterNode.type = "lowpass";
    filterNode.frequency.value = initialFreq * 1.8;
    
    // Configure LFO to modulate the filter cutoff frequency (creating a scanning wah-wah hum!)
    lfoNode.type = "sine";
    lfoNode.frequency.value = initialLfo;
    
    lfoGainNode.gain.value = 45; // amplitude of filter modulation
    
    lfoNode.connect(lfoGainNode);
    lfoGainNode.connect(filterNode.frequency); // connect LFO to filter frequency parameter!
    
    humGain.gain.setValueAtTime(0, audioCtx.currentTime);
    humGain.gain.linearRampToValueAtTime(0.045, audioCtx.currentTime + 1.5);
    
    humOsc.connect(filterNode);
    filterNode.connect(humGain);
    humGain.connect(audioCtx.destination);
    
    humOsc.start();
    lfoNode.start();
    enabled = true;
  } catch (e) {
    console.warn("Autoplay hum block/failure:", e);
  }
}

export function stopHum() {
  if (!enabled || !audioCtx) return;
  try {
    if (humGain) {
      humGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.3);
      setTimeout(() => {
        if (humOsc) {
          humOsc.stop();
          humOsc.disconnect();
          humOsc = null;
        }
        if (lfoNode) {
          lfoNode.stop();
          lfoNode.disconnect();
          lfoNode = null;
        }
        enabled = false;
      }, 400);
    }
  } catch (e) {
    console.warn(e);
  }
}

export function playTick(pitch = 1100, duration = 0.025, type = "sine") {
  initAudio();
  if (!audioCtx) return;
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.35, audioCtx.currentTime + duration);
    
    gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    console.warn(e);
  }
}

export function playSweep() {
  initAudio();
  if (!audioCtx) return;
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(150, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1800, audioCtx.currentTime + 1.0);
    
    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(150, audioCtx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(1800, audioCtx.currentTime + 1.0);
    filter.Q.value = 2.5;
    
    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.09, audioCtx.currentTime + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.0);
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 1.0);
  } catch (e) {
    console.warn(e);
  }
}

export function toggleAudioContext(status, freq = 80, lfo = 3) {
  initAudio();
  if (!audioCtx) return;
  if (status) {
    if (audioCtx.state === "suspended" || audioCtx.state === "interrupted") {
      audioCtx.resume().then(() => {
        startHum(freq, lfo);
      }).catch((e) => console.warn(e));
    } else {
      startHum(freq, lfo);
    }
  } else {
    stopHum();
  }
}

export function updateSynthParameters(freq, lfoSpeed) {
  if (!audioCtx || !enabled) return;
  try {
    if (humOsc) {
      humOsc.frequency.setTargetAtTime(freq, audioCtx.currentTime, 0.1);
    }
    if (filterNode) {
      filterNode.frequency.setTargetAtTime(freq * 1.8, audioCtx.currentTime, 0.1);
    }
    if (lfoNode) {
      lfoNode.frequency.setTargetAtTime(lfoSpeed, audioCtx.currentTime, 0.1);
    }
  } catch (e) {
    console.warn("Error updating synth params:", e);
  }
}

export function robotSpeak(text, active = false) {
  if (!active || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.name.includes("Male") || v.name.includes("Google") || v.name.includes("David")) || voices[0];
    if (voice) {
      utterance.voice = voice;
    }
    utterance.pitch = 0.55;
    utterance.rate = 1.05;
    utterance.volume = 0.5;
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn("Speech API failure:", e);
  }
}
