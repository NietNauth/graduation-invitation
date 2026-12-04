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
  const guest = rawGuest || "bạn";
  if (rawGuest) document.title = `Vé mời cho ${rawGuest} — ${C.film.title}`;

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
  $("#mapFrame").src = `https://www.google.com/maps?q=${q}&output=embed`;
  if (!C.event.dressCode) $("#dressBlock").remove();

  /* ---------- Gallery ---------- */
  const strip = $("#filmstrip");
  const shots = C.gallery || [];
  if (!shots.length) $(".gallery").remove();
  shots.forEach((src, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `Xem ảnh ${i + 1}`);
    b.innerHTML = `<img src="${src}" alt="Ảnh kỷ yếu ${i + 1}" loading="lazy" />`;
    b.addEventListener("click", () => { if (!dragged) openLb(i); });
    strip.appendChild(b);
  });

  // drag-to-scroll with mouse
  let down = false, startX = 0, startScroll = 0, dragged = false;
  strip.addEventListener("mousedown", (e) => { down = true; dragged = false; startX = e.pageX; startScroll = strip.scrollLeft; strip.style.scrollSnapType = "none"; });
  window.addEventListener("mouseup", () => { if (down) { down = false; strip.style.scrollSnapType = ""; } });
  strip.addEventListener("mousemove", (e) => {
    if (!down) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 5) dragged = true;
    strip.scrollLeft = startScroll - dx;
  });
  strip.addEventListener("dragstart", (e) => e.preventDefault());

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

  /* ---------- Music ---------- */
  const bgm = $("#bgm"), soundBtn = $("#soundBtn");
  if (C.music) {
    bgm.src = C.music;
    bgm.volume = 0.55;
    soundBtn.addEventListener("click", () => {
      if (bgm.paused) { bgm.play().catch(() => {}); soundBtn.classList.remove("off"); }
      else { bgm.pause(); soundBtn.classList.add("off"); }
    });
  }

  /* ---------- Opening ---------- */
  const opening = $("#opening");
  $("#playBtn").addEventListener("click", () => {
    opening.classList.add("done");
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    if (C.music) { bgm.play().catch(() => {}); soundBtn.hidden = false; }
    setTimeout(() => opening.remove(), 2000);
  });
})();
