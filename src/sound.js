class SoundKit {
  constructor() {
    this.muted = false;
    this.ctx = null;
    this.lastWarn = -Infinity;
  }

  // Call in a keyboard or pointer event. Audio is always optional.
  unlock() {
    // Opening a device can block the first input even at zero gain.
    if (this.muted) return;
    try {
      const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Context) return;
      if (!this.ctx || this.ctx.state === 'closed') {
        const c = new Context({ latencyHint: 'interactive' });
        this.out = c.createGain();
        this.out.gain.value = this.muted ? 0 : 0.34;
        this.out.connect(c.destination);
        this.noise = c.createBuffer(1, Math.ceil(c.sampleRate * 0.25), c.sampleRate);
        const samples = this.noise.getChannelData(0);
        // Keep sound generation independent of the arena's random sequence.
        let seed = 431;
        for (let i = 0; i < samples.length; i++) {
          seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
          samples[i] = seed / 2147483648 - 1;
        }
        this.ctx = c;
        this.lastWarn = -Infinity;
      }
      if (this.ctx.state !== 'running') {
        const result = this.ctx.resume();
        if (result) result.catch(() => {});
      }
    } catch (_) { /* Audio may be disabled by the browser. */ }
  }

  setMuted(muted) {
    this.muted = !!muted;
    if (!this.ctx || this.ctx.state === 'closed') return;
    this.out.gain.setTargetAtTime(this.muted ? 0 : 0.34, this.ctx.currentTime, 0.004);
  }

  play(name) {
    const c = this.ctx;
    if (this.muted || !c || c.state === 'closed') return;
    const now = c.currentTime;
    if (name === 'warn') {
      if (now - this.lastWarn < 0.32) return;
      this.lastWarn = now;
    }

    // For noise, sweep the centre frequency of a soft band-pass filter.
    const voice = (type, from, to, duration, peak, delay = 0, attack = 0.004) => {
      const t = now + delay, end = t + duration;
      const env = c.createGain();
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(peak, t + attack);
      env.gain.exponentialRampToValueAtTime(0.0001, end);
      env.connect(this.out);
      let source, pitch;
      if (type === 'noise') {
        source = c.createBufferSource();
        source.buffer = this.noise;
        const band = c.createBiquadFilter();
        band.type = 'bandpass';
        band.Q.value = 0.85;
        pitch = band.frequency;
        source.connect(band);
        band.connect(env);
      } else {
        source = c.createOscillator();
        source.type = type;
        pitch = source.frequency;
        source.connect(env);
      }
      pitch.setValueAtTime(from, t);
      pitch.exponentialRampToValueAtTime(to, t + duration * 0.72);
      source.start(t);
      source.stop(end);
    };
    const chime = (notes, spacing, tail, peak) => {
      notes.forEach((hz, i) => voice('triangle', hz, hz, tail, peak, i * spacing));
    };

    switch (name) {
      case 'jump':
        voice('triangle', 330, 880, 0.17, 0.27);
        voice('sine', 660, 1760, 0.11, 0.06, 0.015);
        break;
      case 'double':
        voice('triangle', 530, 1220, 0.2, 0.25);
        voice('sine', 990, 1610, 0.18, 0.075, 0.04);
        break;
      case 'dash':
        voice('noise', 3700, 420, 0.22, 0.5, 0, 0.023);
        voice('sine', 740, 165, 0.14, 0.18);
        voice('triangle', 988, 1480, 0.12, 0.1, 0.028);
        break;
      case 'land':
        voice('noise', 740, 190, 0.085, 0.21);
        voice('sine', 145, 74, 0.09, 0.16);
        break;
      case 'warn':
        voice('sine', 1175, 880, 0.074, 0.075);
        break;
      case 'hit':
        voice('noise', 2100, 165, 0.21, 0.55);
        voice('triangle', 230, 48, 0.24, 0.39);
        voice('square', 392, 98, 0.12, 0.085);
        break;
      case 'start':  chime([440, 659, 880], 0.055, 0.23, 0.25); break;
      case 'level':  chime([659, 988], 0.07, 0.21, 0.19); break;
      case 'record': chime([659, 880, 1109, 1319, 1760], 0.075, 0.36, 0.22); break;
      case 'summon': chime([588,392],.08,.28,.14);break;
      case 'roots':
        voice('noise',320,140,.31,.41);
        voice('triangle',132,68,.25,.25);break;
      case 'petals':chime([698,880,1047,1397],.027,.26,.20);break;
      case 'breath':
        voice('noise',620,90,.52,.54);voice('sine',171,60,.4,.27);break;
      case 'cast':
        voice('sine',860,290,.14,.19);
        voice('noise',2500,460,.13,.28);break;
      case 'strike':voice('triangle',730,495,.11,.19);break;
      case 'starfall':
        voice('noise', 650, 4200, .19, .25, 0, .042);
        chime([784, 988, 1175, 1568, 1976], .038, .26, .16);break;
      case 'frost':
        voice('noise', 5000, 430, .24, .59, 0, .014);
        voice('sine', 240, 69, .32, .25);
        chime([1760, 1319, 2093, 1568], .045, .46, .12);break;
      case 'renew':
        voice('sine', 330, 660, .56, .16, 0, .1);
        chime([523, 659, 784, 1046], .106, .54, .17);break;
      case 'defeat':chime([784,988,1318],.042,.17,.2);break;
      case 'over':   chime([494, 392, 330, 220], 0.11, 0.39, 0.26); break;
      case 'click':  voice('sine', 920, 660, 0.06, 0.16); break;
    }
  }
}
