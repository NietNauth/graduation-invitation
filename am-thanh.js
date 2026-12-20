/* =========================================================
   HIỆU ỨNG ÂM THANH — tạo bằng Web Audio, không cần file
   (không cần sửa file này)
   SFX.projector(giây)  tiếng máy chiếu phim chạy rè rè, lách cách
   SFX.whoosh()         tiếng "vút" nhẹ khi dòng chữ nhỏ hiện ra
   SFX.hit()            tiếng "đập" trầm + ngân kim loại khi tên chính hiện ra
   SFX.chime()          tiếng chuông ấm khi tên khách mời hiện ra
   SFX.riser(giây)      tiếng gió rít dâng lên trước cú boom
   SFX.boom()           tiếng "boom" trầm kiểu trailer
   ========================================================= */
window.SFX = (() => {
  let ctx = null, master = null, reverb = null, silent = null;

  /* iPhone gạt chế độ im lặng thì iOS tắt tiếng Web Audio (dù âm lượng vẫn to).
     - iOS 17+: báo cho iOS biết trang đang "phát nhạc" → bỏ qua công tắc im lặng.
     - iOS cũ: phát kèm một đoạn âm thanh câm bằng thẻ <audio> trong lúc intro, iOS sẽ chuyển sang chế độ phát nhạc. */
  function iosPlaybackMode() {
    try {
      if (navigator.audioSession) { navigator.audioSession.type = "playback"; return; }
      const rate = 8000, n = rate / 2, buf = new ArrayBuffer(44 + n), v = new DataView(buf);
      const str = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
      str(0, "RIFF"); v.setUint32(4, 36 + n, true); str(8, "WAVE"); str(12, "fmt ");
      v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
      str(36, "data"); v.setUint32(40, n, true);
      for (let i = 0; i < n; i++) v.setUint8(44 + i, 128); // 8-bit silence
      silent = new Audio(URL.createObjectURL(new Blob([buf], { type: "audio/wav" })));
      silent.loop = true; silent.setAttribute("playsinline", "");
      silent.play().catch(() => {});
    } catch (e) { /* không sao, chỉ là không lách được chế độ im lặng */ }
  }
  function release() { if (silent) { silent.pause(); silent = null; } }

  function init() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    iosPlaybackMode();
    ctx = new AC();
    if (ctx.state !== "running") ctx.resume();

    const comp = ctx.createDynamicsCompressor(); // keep peaks from clipping on phone speakers
    comp.threshold.value = -8; comp.ratio.value = 12; comp.knee.value = 4; comp.attack.value = 0.002; comp.release.value = 0.25;
    master = ctx.createGain();
    master.gain.value = 0.85;
    master.connect(comp).connect(ctx.destination);

    // generated "cinema hall" reverb
    reverb = ctx.createConvolver();
    const len = ctx.sampleRate * 3.2;
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    reverb.buffer = ir;
    const wet = ctx.createGain(); wet.gain.value = 0.32;
    reverb.connect(wet).connect(master);
    return true;
  }

  function noise(sec) {
    const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * sec), ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(); s.buffer = b;
    return s;
  }

  function env(g, t, a, peak, hold, rel) {
    g.gain.value = 0.0001; // silent until the envelope starts (default gain is 1)
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.setValueAtTime(peak, t + a + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel);
  }

  /* Film projector: shutter clatter at 24 fps + motor hum + hiss */
  function projector(dur = 3, level = 1) {
    if (!init()) return;
    const t = ctx.currentTime + 0.02;
    const out = ctx.createGain();
    env(out, t, 0.25, level, Math.max(0, dur - 1.1), 0.85);
    out.connect(master);

    // mechanical "clunk" as the reel engages
    const k = ctx.createOscillator(), kg = ctx.createGain();
    k.type = "triangle";
    k.frequency.setValueAtTime(140, t);
    k.frequency.exponentialRampToValueAtTime(55, t + 0.15);
    env(kg, t, 0.005, 0.5, 0, 0.18);
    k.connect(kg).connect(master);
    k.start(t); k.stop(t + 0.3);

    // shutter clatter
    const n = noise(dur + 0.5);
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 2600; bp.Q.value = 0.9;
    const clat = ctx.createGain(); clat.gain.value = 0;
    for (let x = 0; x < dur; x += 1 / 24) {
      const tt = t + x + (Math.random() - 0.5) * 0.004;
      const p = 0.4 + Math.random() * 0.18;
      clat.gain.setValueAtTime(0.001, tt);
      clat.gain.linearRampToValueAtTime(p, tt + 0.003);
      clat.gain.exponentialRampToValueAtTime(0.004, tt + 0.028);
    }
    n.connect(bp).connect(clat).connect(out);

    // steady hiss of the lamp / fan
    const h = noise(dur + 0.5);
    const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 4000;
    const hg = ctx.createGain(); hg.gain.value = 0.05;
    h.connect(hp).connect(hg).connect(out);

    // motor hum with a little wobble
    const m = ctx.createOscillator(); m.type = "sawtooth"; m.frequency.value = 50;
    const wob = ctx.createOscillator(), wg = ctx.createGain();
    wob.frequency.value = 6; wg.gain.value = 0.8;
    wob.connect(wg).connect(m.frequency);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 220;
    const mg = ctx.createGain(); mg.gain.value = 0.14;
    m.connect(lp).connect(mg).connect(out);

    [n, h, m, wob].forEach((s) => { s.start(t); s.stop(t + dur + 0.4); });
  }

  /* Soft "swish" for small captions: a short noise swell sweeping upward */
  function whoosh() {
    if (!init()) return;
    const t = ctx.currentTime + 0.01, d = 0.45;
    const n = noise(d + 0.6);
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 1.4;
    bp.frequency.setValueAtTime(700, t);
    bp.frequency.exponentialRampToValueAtTime(3800, t + d);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.6, t + d * 0.8); // narrow band-pass keeps little energy, so this needs to be high
    g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.35);
    n.connect(bp).connect(g);
    g.connect(master); g.connect(reverb);
    n.start(t); n.stop(t + d + 0.6);
    // tiny tick as the text lands
    const o = ctx.createOscillator(), og = ctx.createGain();
    o.type = "sine"; o.frequency.value = 2200;
    env(og, t + d * 0.8, 0.002, 0.08, 0, 0.12);
    o.connect(og); og.connect(master); og.connect(reverb);
    o.start(t + d * 0.8); o.stop(t + d + 0.4);
  }

  /* Title "hit": low thud + metallic ring with a long tail */
  function hit() {
    if (!init()) return;
    const t = ctx.currentTime + 0.01;
    const o = ctx.createOscillator(), og = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(110, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.9);
    env(og, t, 0.005, 0.5, 0, 1.2);
    o.connect(og); og.connect(master); og.connect(reverb);
    o.start(t); o.stop(t + 1.4);
    // inharmonic partials = struck metal
    [[196, 0.09], [523, 0.06], [1046, 0.035], [1397, 0.025]].forEach(([f, a], i) => {
      const p = ctx.createOscillator(), pg = ctx.createGain();
      p.type = "sine"; p.frequency.value = f * (1 + (i % 2 ? 0.004 : -0.003));
      env(pg, t, 0.004, a, 0, 2.4 - i * 0.3);
      p.connect(pg); pg.connect(master); pg.connect(reverb);
      p.start(t); p.stop(t + 2.6);
    });
    const n = noise(0.4);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900;
    const ng = ctx.createGain();
    env(ng, t, 0.002, 0.3, 0, 0.25);
    n.connect(lp).connect(ng).connect(master);
    n.start(t); n.stop(t + 0.4);
  }

  /* Warm two-note chime for the guest's name */
  function chime() {
    if (!init()) return;
    const t = ctx.currentTime + 0.01;
    [[659.25, 0], [987.77, 0.14]].forEach(([f, dt]) => {   // E5 → B5
      [[1, "sine", 0.16], [2, "sine", 0.04], [3.01, "triangle", 0.015]].forEach(([mul, type, a]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type; o.frequency.value = f * mul;
        env(g, t + dt, 0.012, a, 0, 2.2);
        o.connect(g); g.connect(master); g.connect(reverb);
        o.start(t + dt); o.stop(t + dt + 2.4);
      });
    });
  }

  /* Rising whoosh that leads into the boom */
  function riser(dur = 0.7) {
    if (!init()) return;
    const t = ctx.currentTime + 0.01;
    const n = noise(dur + 0.1);
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 2.5;
    bp.frequency.setValueAtTime(300, t);
    bp.frequency.exponentialRampToValueAtTime(5000, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.35, t + dur * 0.95);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.05);
    n.connect(bp).connect(g);
    g.connect(master); g.connect(reverb);
    n.start(t); n.stop(t + dur + 0.1);
  }

  /* Deep trailer "boom" */
  function boom() {
    if (!init()) return;
    const t = ctx.currentTime + 0.01;

    // sub drop
    const o = ctx.createOscillator(), og = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(90, t);
    o.frequency.exponentialRampToValueAtTime(30, t + 2.2);
    env(og, t, 0.008, 0.55, 0.05, 2.6);
    o.connect(og); og.connect(master); og.connect(reverb);
    o.start(t); o.stop(t + 3);

    // second harmonic so it's audible on small phone speakers
    const o2 = ctx.createOscillator(), o2g = ctx.createGain();
    o2.type = "triangle";
    o2.frequency.setValueAtTime(180, t);
    o2.frequency.exponentialRampToValueAtTime(60, t + 1.5);
    env(o2g, t, 0.006, 0.22, 0, 1.4);
    o2.connect(o2g).connect(master);
    o2.start(t); o2.stop(t + 1.8);

    // impact body
    const n = noise(1.2);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass";
    lp.frequency.setValueAtTime(1800, t);
    lp.frequency.exponentialRampToValueAtTime(120, t + 0.8);
    const ng = ctx.createGain();
    env(ng, t, 0.003, 0.4, 0, 0.9);
    n.connect(lp).connect(ng);
    ng.connect(master); ng.connect(reverb);
    n.start(t); n.stop(t + 1.2);
    setTimeout(release, 4000); // intro xong, tắt đoạn âm thanh câm
  }

  function setMuted(m) {
    if (master) master.gain.setTargetAtTime(m ? 0 : 0.85, ctx.currentTime, 0.05);
  }

  const supported = !!(window.AudioContext || window.webkitAudioContext);
  return { init, projector, whoosh, hit, chime, riser, boom, setMuted, supported };
})();
