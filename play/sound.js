// Every sound in the game, made by the browser from numbers: no recordings, nothing to download.
// play([[kind, ms from now, options], ...]) lays a whole move out in time, so blows land when the 3D board shows them.
// Nobody cries out: feet, hooves, bowstrings, iron, wood, horns and drums only.
function makeSound(Ctx) {
  let c = null, out = null, on = true, noise = null;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function begin(ctx) {
    c = ctx; const squash = c.createDynamicsCompressor(); squash.threshold.value = -16; squash.ratio.value = 5; squash.connect(c.destination);
    fresh.to = squash; fresh();
    noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  // a new master gain: cutting the old one off silences everything already laid out in time
  function fresh() { out = c.createGain(); out.gain.value = .75; out.connect(fresh.to); }
  const env = (t, a, len, peak) => { const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + len); g.connect(out); return g; };
  // a puff of noise through a filter: feet, wind, thuds, splinters
  function puff(t, len, freq, q, peak, type = 'bandpass', to = freq) { const s = c.createBufferSource(), f = c.createBiquadFilter(); s.buffer = noise; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(to, t + len); s.connect(f).connect(env(t, .004, len, peak)); s.start(t, Math.random()); s.stop(t + len + .02); }
  function tone(t, len, f0, f1, peak, type = 'sine', a = .004) { const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); o.connect(env(t, a, len, peak)); o.start(t); o.stop(t + len + .02); }
  // a held note on a horn: it swells, wavers and opens up as it is blown harder
  function blown(t, len, f, peak, bright, from = f) {
    const g = c.createGain(), lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1.2; lp.frequency.setValueAtTime(f * 1.5, t); lp.frequency.linearRampToValueAtTime(f * bright, t + Math.min(.25, len / 2)); lp.frequency.linearRampToValueAtTime(f * 1.5, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(peak, t + .07); g.gain.setValueAtTime(peak, t + len * .7); g.gain.linearRampToValueAtTime(.0001, t + len); lp.connect(g).connect(out);
    for (const [k, d] of [[1, -4], [1, 5], [2, 2]]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.detune.value = d; o.frequency.setValueAtTime(from * k, t); o.frequency.exponentialRampToValueAtTime(f * k, t + .12); const og = c.createGain(); og.gain.value = k === 1 ? .5 : .18; o.connect(og).connect(lp); o.start(t); o.stop(t + len + .03); }
  }
  const drum = (t, k = 1, f = 95) => { tone(t, .5, f, f * .5, .55 * k); puff(t, .09, 420, .7, .22 * k); };
  // Each army's call: [note, start, length] in seconds, how bright the horn is, and drums if it had them. Invented tunes on the right sort of horn.
  const CALLS = {
    ENG: { b: 7, n: [[294, 0, .16], [294, .19, .16], [392, .38, .2], [494, .62, .7]] }, // straight trumpet
    MON: { b: 3, n: [[98, 0, .95]], d: [0, .22, .44, .66, .88], g: 82 }, // a deep horn over kettledrums
    JPN: { b: 2.6, n: [[196, 0, .5, 150], [262, .55, .8, 196]] }, // conch: slides up to its note
    VIK: { b: 3.2, n: [[131, 0, .5], [196, .5, .85]] }, // cow horn
    ROM: { b: 5, n: [[196, 0, .22], [262, .25, .22], [330, .5, .75]] }, // the great curved horn
    CAR: { b: 4, n: [[147, 0, .4], [220, .42, .3], [175, .75, .65]], d: [0, .42, .75] },
    ASY: { b: 6.5, n: [[247, 0, .14], [247, .17, .14], [294, .34, .3], [220, .68, .75]], d: [0, .17, .34, .68, .9], g: 74 }, // a straight bronze trumpet over a deep drum
    HUS: { b: 6, n: [[330, 0, .2], [294, .22, .2], [262, .44, .2], [330, .66, .6]], d: [0, .33, .66, .82] }, // a shawm and a marching drum
  };
  const K = {
    foot(t, { v = 1 }) { puff(t, .07, rnd(260, 420), .8, .34 * v); puff(t, .03, 1500, 1, .1 * v); tone(t, .06, rnd(100, 125), 60, .12 * v); },
    hoof(t, { v = 1 }) { puff(t, .045, rnd(700, 1000), 2, .22 * v); tone(t, .06, rnd(170, 210), 90, .2 * v); },
    heavy(t, { v = 1 }) { tone(t, .22, 78, 38, .5 * v); puff(t, .12, 200, .7, .2 * v); },
    wheel(t, { v = 1 }) { puff(t, .3, rnd(180, 240), 1.5, .55 * v); tone(t + .05, .14, rnd(420, 520), rnd(330, 390), .07 * v, 'sawtooth'); }, // rumble, and the axle complaining
    bow(t, { v = 1 }) { tone(t, .14, 240, 118, .28 * v, 'triangle'); puff(t + .02, .2, 2600, 1.2, .13 * v, 'bandpass', 1100); },
    crossbow(t, { v = 1 }) { puff(t, .03, 1800, 3, .4 * v); tone(t, .1, 320, 110, .35 * v, 'triangle'); puff(t + .02, .15, 2800, 1.4, .1 * v); },
    engine(t, { v = 1 }) { tone(t, .28, 130, 52, .6 * v, 'triangle'); puff(t, .1, 900, 1, .4 * v); puff(t + .03, .26, 1900, 1, .16 * v, 'bandpass', 700); }, // the scorpion
    sling(t, { v = 1 }) { for (let i = 0; i < 3; i++) puff(t - .24 + i * .1, .1, 700 + i * 250, 3, .34 * v, 'bandpass', 1100 + i * 300); puff(t + .05, .16, 2000, 1.5, .3 * v); },
    cast(t, { v = 1 }) { puff(t, .22, 900, 1.2, .5 * v, 'bandpass', 1700); }, // pilum and javelin
    gun(t, { v = 1 }) { puff(t, .5, 2400, .4, .6 * v, 'lowpass', 160); tone(t, .3, 110, 40, .6 * v); },
    thud(t, { v = 1 }) { puff(t, .06, 900, 1.4, .34 * v); tone(t, .1, 190, 80, .34 * v); },
    wood(t, { v = 1 }) { puff(t, .05, 1500, 4, .4 * v); tone(t, .09, 410, 260, .28 * v, 'triangle'); tone(t, .16, 150, 95, .25 * v); },
    // iron on iron: partials that don't agree with each other, over the weight of the blow
    clash(t, { v = 1 }) { const f = rnd(560, 680); for (const [k, l, p] of [[1, .4, .1], [2.32, .5, .08], [3.67, .34, .07], [5.13, .24, .05], [7.7, .14, .035]]) tone(t, l, f * k, f * k * .995, p * v, 'sine', .001); puff(t, .05, 3400, .8, .3 * v); tone(t, .12, 170, 70, .34 * v); },
    bead(t, { v = 1 }) { tone(t, .045, 1250, 900, .2 * v, 'triangle', .001); puff(t, .02, 3200, 3, .16 * v); tone(t + .055, .03, 1400, 1100, .07 * v, 'triangle', .001); }, // a bead knocks against its neighbours
    fall(t, { v = 1 }) { tone(t, .2, 98, 44, .42 * v); puff(t, .16, 340, .7, .26 * v); puff(t + .07, .09, 1300, 2, .08 * v); },
    dig(t, { v = 1 }) { for (let i = 0; i < 3; i++) { puff(t + i * .3, .15, 1300, .9, .5 * v, 'bandpass', 600); puff(t + .14 + i * .3, .1, 300, .7, .4 * v); } },
    elephant(t, { v = 1 }) { blown(t, .28, 520, .16 * v, 6, 300); blown(t + .24, .6, 610, .2 * v, 7, 520); },
    drum(t, { v = 1, f }) { drum(t, v, f); },
    roll(t, { v = 1, n = 14, d = .075 }) { for (let i = 0; i < n; i++) drum(t + i * d, v * (.35 + .65 * i / n), 88); },
    call(t, { army, v = 1 }) { const C = CALLS[army] || CALLS.ENG; for (const [f, at, len, from] of C.n) blown(t + at, len, f, .34 * v, C.b, from); for (const at of C.d || []) drum(t + at, .6 * v, C.g); },
    broken(t, { army, v = 1 }) { const f = (CALLS[army] || CALLS.ENG).n[0][0]; blown(t, .35, f, .2 * v, 3); blown(t + .4, .35, f * .84, .18 * v, 2.6); blown(t + .8, 1, f * .63, .16 * v, 2.2, f * .75); }, // a call that can't hold its note
    knell(t, { v = 1 }) { tone(t, 1.8, 66, 40, .75 * v); puff(t, .3, 180, .6, .4 * v); for (const [k, p] of [[1, .1], [2.76, .05], [5.4, .025]]) tone(t, 2.2, 131 * k, 130 * k, p * v, 'sine', .002); },
  };
  return {
    kinds: Object.keys(K), armies: Object.keys(CALLS),
    // Browsers allow no sound before the first touch, so the page calls this from one.
    wake() { if (!on) return; try { if (!c && Ctx) begin(new Ctx()); if (c && c.state === 'suspended') c.resume(); } catch (e) { c = null; } },
    // Put away: silence at once, and nothing left over to play on coming back. rouse() makes no sound machine of its own, so it needs no touch.
    sleep() { if (!c) return; this.stop(); c.suspend().catch(() => {}); }, rouse() { if (c) this.wake(); },
    on(v) { on = v; if (!v) this.stop(); else this.wake(); },
    play(list) { if (!on || !c || c.state !== 'running') return; const t0 = c.currentTime + .03; for (const [k, ms, o] of list) K[k](Math.max(t0, t0 + ms / 1000), o || {}); },
    stop() { if (!c) return; const g = out; g.gain.setTargetAtTime(0, c.currentTime, .03); setTimeout(() => g.disconnect(), 300); fresh(); },
    render(ctx, k, o) { begin(ctx); K[k](.3, o || {}); }, // the checks draw a sound to a buffer with this
  };
}
