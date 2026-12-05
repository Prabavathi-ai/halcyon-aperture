let audio;
function beep(freq, length, type = 'sine') {
  audio = audio || new AudioContext();
  const o = audio.createOscillator();
  const v = audio.createGain();
  o.type = type;
  o.frequency.value = freq;
  v.gain.setValueAtTime(0.08, audio.currentTime);
  v.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + length);
  o.connect(v).connect(audio.destination);
  o.start();
  o.stop(audio.currentTime + length);
}
G.onClean.push(() => beep(440 + G.combo * 60, 0.15));
G.onMiss.push(() => beep(70, 0.5, 'sawtooth'));