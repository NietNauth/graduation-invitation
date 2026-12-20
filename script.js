(() => {
  const C = window.INVITE;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), C);
  const TZ = "Asia/Ho_Chi_Minh";

  /* ---------- Guest from link: ?to=Tên (chỉ nhận tên có trong config.guests) ---------- */
  const params = new URLSearchParams(location.search);
  const asked = GuestKey.clean(params.get("to"));
  const allowed = new Set(C.guests || []);
  const rawGuest = asked && allowed.has(GuestKey.key(asked)) ? asked : "";
  // Không có ?to= hoặc tên không nằm trong danh sách khách → hiện trang lỗi 404, không hiện thiệp
  if (!rawGuest) {
    document.title = "404 — Không tìm thấy trang";
    document.body.className = "notfound";
    document.body.innerHTML =
      '<main class="e404"><p class="e404-code">404</p>' +
      "<p>Trang này không tồn tại hoặc đường link không đúng.</p></main>";
    document.documentElement.classList.remove("wait");
    return;
  }
  const guest = rawGuest;
  document.title = `Vé mời cho ${rawGuest} — ${C.film.title}`;
  document.documentElement.classList.remove("wait");

  /* ---------- Fill text ---------- */
  $$("[data-bind]").forEach((el) => { el.textContent = get(el.dataset.bind) ?? ""; });
  $$("[data-guest]").forEach((el) => { el.textContent = guest; });
  $$("[data-chapter]").forEach((el) => {
    const ch = C.chapters[+el.dataset.chapter];
    el.textContent = ch ? ch[el.dataset.field] : "";
  });
  C.chapters.forEach((ch, i) => { if (!ch) { const s = $(`#ch-${i}`); s && s.remove(); } });

  /* ---------- Images (paths live in config.js) ---------- */
  $$("[data-img]").forEach((el) => {
    const src = (C.images || {})[el.dataset.img];
    if (!src) return;
    if (el.tagName === "SOURCE") el.srcset = src; else el.src = src;
  });

  /* ---------- Dates ---------- */
  const start = new Date(C.event.start);
  const end = new Date(C.event.end || C.event.start);
  const fmt = (d, opt) => new Intl.DateTimeFormat("vi-VN", { timeZone: TZ, ...opt }).format(d);
  const dd = fmt(start, { day: "2-digit" });
  const mm = fmt(start, { month: "2-digit" });
  const yyyy = fmt(start, { year: "numeric" });
  const hhmm = (d) => fmt(d, { hour: "2-digit", minute: "2-digit", hour12: false });
  let weekday = fmt(start, { weekday: "long" });
  weekday = weekday.charAt(0).toUpperCase() + weekday.slice(1);

  $("#premiereDate").textContent = `${dd}.${mm}.${yyyy}`;
  $("#tDate").textContent = `${weekday}, ${dd}/${mm}/${yyyy}`;
  $("#tTime").textContent = C.event.end ? `${hhmm(start)} – ${hhmm(end)}` : hhmm(start);
  $("#tStubDate").textContent = `${dd}.${mm}.${yyyy.slice(2)}`;

  /* ---------- Ticket number + barcode (fixed per guest) ---------- */
  let h = 2166136261;
  for (const ch of guest.toLowerCase()) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  $("#tNo").textContent = "No. " + String((h % 9000) + 1000);
  const bc = $("#barcode");
  let seed = h || 1;
  const rand = () => ((seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 4294967296);
  for (let i = 0; i < 30; i++) {
    const b = document.createElement("i");
    b.style.width = 1 + Math.floor(rand() * 3) + "px";
    bc.appendChild(b);
  }

  /* ---------- Countdown ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const cdBox = $("#countdown"), cdDone = $("#cdDone");
  function tick() {
    const now = Date.now();
    let diff = start - now;
    if (diff <= 0) {
      cdBox.hidden = true;
      cdDone.hidden = false;
      cdDone.textContent = now < end ? "Phim đang chiếu — vào rạp thôi! 🎬" : "Đã công chiếu. Cảm ơn bạn đã đến xem ❤️";
      return;
    }
    const s = Math.floor(diff / 1000);
    $("#cdD").textContent = pad(Math.floor(s / 86400));
    $("#cdH").textContent = pad(Math.floor((s % 86400) / 3600));
    $("#cdM").textContent = pad(Math.floor((s % 3600) / 60));
    $("#cdS").textContent = pad(s % 60);
    setTimeout(tick, 1000 - (now % 1000));
  }
  tick();

  /* ---------- Calendar ---------- */
  const utc = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const calTitle = `Lễ Tốt Nghiệp của ${C.graduate.name}`;
  const calDetails = `Vé mời "${C.film.title}" 🎬\n${location.href}`;
  const calLoc = `${C.event.venue}, ${C.event.address}`;
  $("#gcalBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(calTitle)}` +
    `&dates=${utc(start)}/${utc(end)}` +
    `&details=${encodeURIComponent(calDetails)}` +
    `&location=${encodeURIComponent(calLoc)}`;

  $("#icsBtn").addEventListener("click", () => {
    const esc = (s) => s.replace(/[\\,;]/g, (m) => "\\" + m).replace(/\n/g, "\\n");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//the-graduate//vi", "BEGIN:VEVENT",
      `UID:${utc(start)}-graduation@invite`, `DTSTAMP:${utc(new Date())}`,
      `DTSTART:${utc(start)}`, `DTEND:${utc(end)}`,
      `SUMMARY:${esc(calTitle)}`, `LOCATION:${esc(calLoc)}`, `DESCRIPTION:${esc(calDetails)}`,
      "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", "DESCRIPTION:Sắp đến giờ công chiếu!", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = "le-tot-nghiep.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });

  /* ---------- RSVP + contact ---------- */
  const phone = (C.contact.phone || "").replace(/\D/g, "");
  const rsvpBtn = $("#rsvpBtn");
  if (C.rsvp.url) {
    rsvpBtn.href = C.rsvp.url;
  } else if (phone) {
    rsvpBtn.href = `https://zalo.me/${phone}`;
    rsvpBtn.textContent = `Nhắn ${C.graduate.shortName} giữ chỗ`;
  } else {
    rsvpBtn.remove();
  }
  $("#rsvpNote").textContent = C.rsvp.deadline
    ? `Báo ${C.graduate.shortName} trước ngày ${C.rsvp.deadline} để mình giữ ghế cho bạn nhé.`
    : `Báo ${C.graduate.shortName} một tiếng để mình giữ ghế cho bạn nhé.`;

  const contactRow = $("#contactRow");
  const addContact = (label, href) => {
    const a = document.createElement("a");
    a.className = "btn"; a.textContent = label; a.href = href;
    if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
    contactRow.appendChild(a);
  };
  if (phone && C.rsvp.url) addContact("Zalo", `https://zalo.me/${phone}`);
  if (C.contact.messenger) addContact("Messenger", `https://m.me/${C.contact.messenger}`);
  if (phone) addContact("Gọi điện", `tel:${phone}`);

  /* ---------- Map ---------- */
  const q = encodeURIComponent(C.event.address || C.event.venue);
  $("#mapLink").href = C.event.mapUrl || `https://www.google.com/maps/search/?api=1&query=${q}`;
  // embedded map: pin the exact spot from the Google Maps link (…!3d<lat>!4d<lng>) when there is one
  const pin = (C.event.mapUrl || "").match(/!3d(-?[\d.]+)!4d(-?[\d.]+)/);
  $("#mapFrame").src = pin
    ? `https://www.google.com/maps?q=${pin[1]},${pin[2]}&z=17&output=embed`
    : `https://www.google.com/maps?q=${q}&output=embed`;
  if (!C.event.dressCode) $("#dressBlock").remove();
  if (!C.event.seat) $('.t-grid [data-bind="event.seat"]').parentElement.remove(); // không in dòng "Ghế" trên vé

  /* ---------- Gallery: endless auto-scrolling filmstrip ---------- */
  const strip = $("#filmstrip");
  const shots = C.gallery || [];
  if (!shots.length) $(".gallery").remove();
  // Two copies of the photos: when the first copy has scrolled past, jump back by
  // exactly one copy's width, which looks identical, so the loop has no visible seam.
  for (let copy = 0; copy < 2; copy++) {
    shots.forEach((src, i) => {
      const b = document.createElement("button");
      b.type = "button";
      if (copy) { b.tabIndex = -1; b.setAttribute("aria-hidden", "true"); }
      else b.setAttribute("aria-label", `Xem ảnh ${i + 1}`);
      b.innerHTML = `<img src="${src}" alt="${copy ? "" : `Ảnh kỷ yếu ${i + 1}`}" loading="lazy" />`;
      b.addEventListener("click", () => { if (!dragged) openLb(i); });
      strip.appendChild(b);
    });
  }

  // drag-to-scroll with mouse
  let down = false, startX = 0, startScroll = 0, dragged = false;
  strip.addEventListener("mousedown", (e) => { down = true; dragged = false; startX = e.pageX; startScroll = strip.scrollLeft; });
  window.addEventListener("mouseup", () => { down = false; });
  strip.addEventListener("mousemove", (e) => {
    if (!down) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 5) dragged = true;
    strip.scrollLeft = startScroll - dx;
  });
  strip.addEventListener("dragstart", (e) => e.preventDefault());

  // auto-scroll
  const STRIP_SPEED = 45; // px per second
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stripPos = 0, lastFrame = 0, holdUntil = 0, stripOnScreen = false, hovering = false, touching = false;
  const holdFor = (ms) => { holdUntil = performance.now() + ms; };
  strip.addEventListener("mouseenter", () => { hovering = true; });
  strip.addEventListener("mouseleave", () => { hovering = false; });
  strip.addEventListener("touchstart", () => { touching = true; }, { passive: true });
  // resumes at once on release (after any fling has settled, see stripFrame)
  strip.addEventListener("touchend", () => { touching = false; }, { passive: true });
  strip.addEventListener("wheel", () => holdFor(250), { passive: true });
  new IntersectionObserver(([en]) => { stripOnScreen = en.isIntersecting; }).observe(strip);

  function stripFrame(now) {
    const dt = lastFrame ? Math.min(now - lastFrame, 100) / 1000 : 0;
    lastFrame = now;
    const loopW = shots.length ? strip.children[shots.length].offsetLeft - strip.children[0].offsetLeft : 0;
    const running = stripOnScreen && !reduceMotion && !hovering && !touching && !down
                    && $("#lightbox").hidden && now > holdUntil;
    if (running && loopW > 0 && Math.abs(strip.scrollLeft - stripPos) > 3) {
      // moved by something other than us (trackpad, scrollbar, keyboard): follow it and pause
      stripPos = strip.scrollLeft;
      holdFor(250); // still moving (fling, trackpad) → wait until it settles
    } else if (running && loopW > 0) {
      stripPos += STRIP_SPEED * dt;            // keep our own float: scrollLeft may round
      if (stripPos >= loopW) stripPos -= loopW;
      strip.scrollLeft = stripPos;
    } else {
      stripPos = strip.scrollLeft;             // follow the guest's own scrolling
      if (loopW > 0 && !touching && !down) {   // keep manual scrolling endless too
        if (stripPos >= loopW) strip.scrollLeft = stripPos -= loopW;
        else if (stripPos <= 0 && now > holdUntil) strip.scrollLeft = stripPos += loopW;
      }
    }
    requestAnimationFrame(stripFrame);
  }
  if (shots.length) requestAnimationFrame(stripFrame);

  // lightbox
  const lb = $("#lightbox"), lbImg = $("#lbImg");
  let cur = 0;
  function openLb(i) { cur = (i + shots.length) % shots.length; lbImg.src = shots[cur]; lb.hidden = false; }
  const closeLb = () => { lb.hidden = true; };
  $(".lb-close").addEventListener("click", closeLb);
  $(".lb-nav.prev").addEventListener("click", (e) => { e.stopPropagation(); openLb(cur - 1); });
  $(".lb-nav.next").addEventListener("click", (e) => { e.stopPropagation(); openLb(cur + 1); });
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  window.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") openLb(cur - 1);
    if (e.key === "ArrowRight") openLb(cur + 1);
  });
  let tx = 0;
  lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) openLb(cur + (dx < 0 ? 1 : -1));
  });

  /* ---------- Credits ---------- */
  const roll = $("#creditsRoll");
  const title = document.createElement("p");
  title.className = "c-title"; title.textContent = C.film.title;
  roll.appendChild(title);
  C.credits.forEach(([role, name]) => {
    const dl = document.createElement("dl");
    if (name === "{guest}") dl.className = "c-guest";
    const dt = document.createElement("dt"); dt.textContent = role;
    const ddEl = document.createElement("dd"); ddEl.textContent = name === "{guest}" ? guest : name;
    dl.append(dt, ddEl);
    roll.appendChild(dl);
  });
  const endLine = document.createElement("p");
  endLine.className = "c-end";
  endLine.textContent = `Công chiếu ${dd}.${mm}.${yyyy} · ${C.event.venue}`;
  roll.appendChild(endLine);

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.18 });
  $$(".reveal, .scene, .ending").forEach((el) => io.observe(el));

  /* ---------- Sound: effects + background music ---------- */
  const bgm = $("#bgm"), soundBtn = $("#soundBtn");
  const SFX = window.SFX;
  const useSfx = C.soundEffects !== false && SFX && SFX.supported;
  const MUSIC_VOL = 0.5;
  const MUSIC_AT_GALLERY = C.musicStart !== "opening"; // default: music starts at the "Hậu trường" strip
  let muted = false, musicWanted = false, fadeId = 0;
  if (C.music) { bgm.src = C.music; bgm.volume = 0; }

  // Must run inside the ▶ click: iPhones only let audio play later if it was started by a tap.
  // Gọi play() rồi pause() NGAY trong cùng cú bấm: đủ để iPhone cho phép phát sau này, mà không kêu tiếng nào.
  // (Cách cũ đợi nhạc tải xong mới pause → trên mạng chậm/iPhone nhạc lọt ra ngay lúc bấm ▶.)
  // Nhạc giữ ở trạng thái tắt tiếng cho tới khi setMusic(true) bật nó lên ở phần "Hậu trường".
  function unlockMusic() {
    if (!C.music) return;
    bgm.muted = true;
    const p = bgm.play();
    bgm.pause();
    if (p && p.catch) p.catch(() => {}); // play() bị pause() cắt ngang → báo lỗi AbortError, bỏ qua
  }

  // Fade music in (on = true) or fade it out and pause (on = false).
  // A newer fade cancels an older one; pausing keeps the position, so it resumes mid-song.
  function setMusic(on, ms) {
    musicWanted = on;
    if (!C.music) return;
    const id = ++fadeId;
    if (on) {
      if (muted) return;
      bgm.muted = false;
      if (bgm.paused) bgm.play().catch(() => {});
    } else if (bgm.paused) return;
    const from = bgm.volume, to = on ? MUSIC_VOL : 0, t0 = performance.now();
    (function step(now) {
      if (id !== fadeId) return;
      const k = Math.min(1, (now - t0) / ms);
      const e = on ? k * k : 1 - (1 - k) * (1 - k); // gentle swell in, soft tail out
      bgm.volume = Math.min(1, Math.max(0, from + (to - from) * e));
      if (k < 1) requestAnimationFrame(step);
      else if (!on) bgm.pause();
    })(t0);
  }
  const fadeInMusic = (ms = 4000) => setMusic(true, ms);

  soundBtn.addEventListener("click", () => {
    muted = !muted;
    soundBtn.classList.toggle("off", muted);
    if (useSfx) SFX.setMuted(muted);
    if (C.music && musicWanted) {              // only where music is meant to be playing
      if (muted) { fadeId++; bgm.pause(); }
      else { bgm.volume = 0; setMusic(true, 1000); }
    }
  });

  // Music zone = from the "Hậu trường" strip down to the footer.
  // Scroll into it → music swells in; scroll back up above it → music fades out and stops.
  const galleryEl = $(".gallery");
  if (C.music && MUSIC_AT_GALLERY && galleryEl) {
    let ticking = false;
    const checkZone = () => {
      ticking = false;
      if ($("#opening")) return;
      const inZone = galleryEl.getBoundingClientRect().top < innerHeight * 0.7; // reached it, or below it
      if (inZone !== musicWanted) setMusic(inZone, inZone ? 2500 : 1500);
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(checkZone); } }, { passive: true });
  }

  /* ---------- Opening ---------- */
  // Press ▶ → projector rolls → each line appears with its own sound → riser → BOOM as the bars open → music
  const opening = $("#opening"), playBtn = $("#playBtn"), gate = $("#gate");

  // [ms after pressing ▶, line to show, sound to play]
  const SCRIPT = [
    [700,  ".ol-1", "whoosh"],  // "Một bộ phim về"
    [1500, ".ol-2", "hit"],     // tên bạn
    [3100, ".ol-3", "whoosh"],  // "Dành riêng cho"
    [3800, ".ol-4", "chime"],   // tên khách mời
  ];
  const RISER_AT = 5000, CURTAIN_AT = 5700;

  // Reel: photos flash behind the text. Loaded while the guest is still on the ▶ screen;
  // a photo that has not finished loading is simply skipped, so a slow network never stalls it.
  const reelBox = $(".reel", opening);
  const reelFrames = reduceMotion ? [] : (C.openingReel || []).map((src) => {
    const fr = document.createElement("div"), im = new Image();
    fr.className = "frame";
    fr.style.backgroundImage = `url("${src}")`;   // blurred fill behind the photo
    im.alt = ""; im.decoding = "async"; im.src = src;
    fr.appendChild(im);
    reelBox.appendChild(fr);
    return fr;
  });
  // Fill the screen when that crops little; otherwise show the whole photo over its blurred copy
  function fitFrame(fr) {
    const im = fr.firstChild, box = reelBox.getBoundingClientRect();
    const a = im.naturalWidth / im.naturalHeight, b = box.width / box.height;
    fr.classList.toggle("whole", 1 - Math.min(a, b) / Math.max(a, b) > 0.25);
  }
  function runReel() {
    if (!reelFrames.length) return;
    let t = 200, dt = 260, n = 0, prev = null;
    while (t < CURTAIN_AT) {
      setTimeout(() => {
        const ready = reelFrames.filter((fr) => fr.firstChild.complete && fr.firstChild.naturalWidth);
        if (!ready.length) return;
        const fr = ready[n++ % ready.length];
        fitFrame(fr);
        if (prev) prev.classList.remove("on");
        fr.classList.remove("on"); void fr.offsetWidth; fr.classList.add("on"); // restart the flash
        prev = fr;
      }, t);
      t += dt;
      // quick cuts while the lines appear, then faster and faster with the riser
      dt = t < RISER_AT - 200 ? Math.max(190, dt * 0.95) : Math.max(60, dt * 0.7);
    }
    setTimeout(() => opening.classList.add("reel-peak"), RISER_AT);
  }

  function openCurtain() {
    opening.classList.remove("rolling");
    opening.classList.add("done");
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    if (useSfx) SFX.boom();
    if (!MUSIC_AT_GALLERY) setTimeout(() => fadeInMusic(), useSfx ? 900 : 0);
    if (C.music || useSfx) soundBtn.hidden = false;
    setTimeout(() => opening.remove(), 2000);
  }

  playBtn.addEventListener("click", () => {
    playBtn.disabled = true;
    unlockMusic();
    gate.classList.add("gone");
    setTimeout(() => gate.remove(), 600); // gone from the page once it has faded out
    if (useSfx) {
      SFX.init();
      SFX.projector(CURTAIN_AT / 1000 + 0.8, 0.55); // quieter bed under the text sounds
      opening.classList.add("rolling");
    }
    SCRIPT.forEach(([at, sel, sound]) => setTimeout(() => {
      $(sel, opening).classList.add("show");
      if (useSfx) SFX[sound]();
    }, at));
    runReel();
    if (useSfx) setTimeout(() => SFX.riser(0.7), RISER_AT);
    setTimeout(openCurtain, CURTAIN_AT);
  }, { once: true });

  /* ---------- Gợi ý "kéo xuống" mờ đi khi khách đã cuộn ---------- */
  const cue = $(".scroll-cue");
  if (cue) addEventListener("scroll", () => cue.classList.toggle("gone", scrollY > 80), { passive: true });
})();
