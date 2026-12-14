(() => {
  "use strict";

  /* ================= Scroll-driven video (image sequence) ================= */
  // 240 frames extracted from the original 10 s / 24 fps video.
  // Scroll position picks the frame, so scrolling plays the video forward and back.
  const FRAME_COUNT = 240;
  const framePath = (i) => `frames/frame_${String(i + 1).padStart(3, "0")}.webp`;

  const section = document.getElementById("scrolly");
  const canvas = document.getElementById("frames");
  const ctx = canvas.getContext("2d");
  const loader = document.getElementById("loader");
  const loaderPct = document.getElementById("loaderPct");
  const fill = document.getElementById("progressFill");
  const hint = document.getElementById("scrollHint");
  const chapters = [...document.querySelectorAll(".chapter")];
  const steps = [...document.querySelectorAll(".progress__steps li")];
  const stepAt = [0, 0.4, 0.62, 0.86];

  const images = new Array(FRAME_COUNT);
  const ready = new Array(FRAME_COUNT).fill(false);

  let target = 0;   // scroll progress 0..1
  let current = 0;  // smoothed progress (gives the scrub a little inertia)
  let rafId = null;
  let vw = 0, vh = 0;
  let lastDrawn = -1;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // Phones fire resize when the address bar slides; skip if the canvas size is the same.
    if (canvas.clientWidth === vw && canvas.clientHeight === vh && canvas.width === Math.round(vw * dpr)) return;
    vw = canvas.clientWidth;
    vh = canvas.clientHeight;
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingQuality = "high";
    lastDrawn = -1;
    draw(current);
  }

  // Closest frame that has already loaded (while the rest are still downloading)
  function nearestReady(i) {
    if (ready[i]) return i;
    for (let d = 1; d < FRAME_COUNT; d++) {
      if (i - d >= 0 && ready[i - d]) return i - d;
      if (i + d < FRAME_COUNT && ready[i + d]) return i + d;
    }
    return -1;
  }

  function draw(p) {
    if (!vw) return;
    const idx = nearestReady(Math.round(p * (FRAME_COUNT - 1)));
    if (idx < 0 || idx === lastDrawn) return;
    const img = images[idx];
    const ir = img.naturalWidth / img.naturalHeight;
    let w, h;
    if (vw / vh > ir) { w = vw; h = vw / ir; } else { h = vh; w = vh * ir; }
    ctx.drawImage(img, (vw - w) / 2, (vh - h) / 2, w, h);
    lastDrawn = idx;
  }

  function readProgress() {
    const rect = section.getBoundingClientRect();
    const total = section.offsetHeight - window.innerHeight;
    target = Math.min(1, Math.max(0, -rect.top / total));
  }

  function updateUI(p) {
    fill.style.transform = `scaleY(${p})`;
    hint.classList.toggle("is-gone", p > 0.02);
    for (const ch of chapters) {
      const from = parseFloat(ch.dataset.from);
      const to = parseFloat(ch.dataset.to);
      ch.classList.toggle("is-active", p >= from && p < to);
    }
    steps.forEach((s, k) => s.classList.toggle("is-on", p >= stepAt[k] - 0.02));
  }

  function tick() {
    const diff = target - current;
    current += diff * 0.18;
    if (Math.abs(diff) < 0.0003) current = target;
    draw(current);
    updateUI(current);
    rafId = current === target ? null : requestAnimationFrame(tick);
  }

  function onScroll() {
    readProgress();
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  // Load a coarse pass first (every 8th frame) so scrubbing works right away,
  // then fill in the frames between.
  // On phones (or with data saver on) only every 2nd frame is downloaded:
  // half the data, and draw() falls back to the nearest loaded frame.
  const lite = window.matchMedia("(max-width: 640px)").matches || (navigator.connection && navigator.connection.saveData);
  const STEP = lite ? 2 : 1;
  const order = [];
  for (let i = 0; i < FRAME_COUNT; i += 8) order.push(i);
  order.push(FRAME_COUNT - 1);
  for (let i = 0; i < FRAME_COUNT; i += STEP) if (!order.includes(i)) order.push(i);
  const coarse = Math.ceil(FRAME_COUNT / 8) + 1;
  let loaded = 0;
  let started = false;

  function start() {
    started = true;
    loader.classList.add("is-done");
    resize();
    readProgress();
    current = target;
    draw(current);
    updateUI(current);
  }

  order.forEach((i) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      ready[i] = true;
      loaded++;
      if (!started) {
        loaderPct.textContent = `${Math.min(100, Math.round((loaded / coarse) * 100))}%`;
        if (i === 0) resize();
        if (loaded >= coarse) start();
      } else {
        // a closer frame may have just arrived; draw() skips if nothing changed
        draw(current);
      }
    };
    img.onerror = () => { loaded++; if (!started && loaded >= coarse) start(); };
    img.src = framePath(i);
    images[i] = img;
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => { resize(); onScroll(); });

  /* ================= Nav ================= */
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Zatvori meni" : "Otvori meni");
  };
  navToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  document.addEventListener("click", (e) => { if (!nav.contains(e.target)) setMenu(false); });

  // The header stays glued to the top; past the hero it turns solid.
  window.addEventListener("scroll", () => {
    nav.classList.toggle("is-solid", window.scrollY > section.offsetHeight - window.innerHeight);
  }, { passive: true });

  /* Menu tabs and price cards are built in menu.js */

  /* ================= Back to top ================= */
  // The ring fills from 0 to 100 % between the top and the bottom of the page.
  const toTop = document.getElementById("toTop");
  const toTopFill = document.getElementById("toTopFill");
  const updateToTop = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    toTopFill.style.strokeDashoffset = String(100 - p * 100);
    toTop.classList.toggle("is-shown", window.scrollY > window.innerHeight * 0.6);
  };
  window.addEventListener("scroll", updateToTop, { passive: true });
  window.addEventListener("resize", updateToTop);
  updateToTop();
  toTop.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.querySelector("#nav .logo").focus({ preventScroll: true });
  });

  /* ================= Bottom tab bar (phones) ================= */
  // Shows once the guest scrolls past the start; the pill follows the section in view.
  // "Priča" and the hero have no tab, so there no pill is expanded.
  const tabbar = document.getElementById("tabbar");
  const tabItems = [...tabbar.querySelectorAll("[data-spy]")];
  const spyOrder = ["scrolly", "meni", "prica", "galerija", "posetite", "rezervacija"]
    .map((id) => document.getElementById(id)).filter(Boolean);
  let tabActive = null;
  const updateTabbar = () => {
    tabbar.classList.toggle("is-shown", window.scrollY > window.innerHeight * 0.6);
    const line = window.innerHeight * 0.45;
    let cur = null;
    for (const el of spyOrder) if (el.getBoundingClientRect().top <= line) cur = el.id;
    // at the very bottom the reservation is in view even if its top never reaches the line
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = "rezervacija";
    if (cur === tabActive) return;
    tabActive = cur;
    tabItems.forEach((a) => {
      const on = a.dataset.spy === cur;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  };
  window.addEventListener("scroll", updateTabbar, { passive: true });
  window.addEventListener("resize", updateTabbar);
  updateTabbar();

  /* ================= Reveal on scroll + counters ================= */
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    }
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  const countIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target;
      const end = parseInt(el.dataset.count, 10);
      const start = performance.now();
      const dur = 1600;
      const step = (now) => {
        const k = Math.min(1, (now - start) / dur);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countIO.unobserve(el);
    }
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach((el) => countIO.observe(el));

  /* ================= Open now ================= */
  const openNow = document.getElementById("openNow");
  // [opens, closes] per day, 0 = Sunday. 24 means midnight. Same in both places.
  const hours = { 0: [8, 24], 1: [8, 24], 2: [8, 24], 3: [8, 24], 4: [8, 24], 5: [8, 24], 6: [8, 24] };
  const now = new Date();
  const [o, c] = hours[now.getDay()];
  const h = now.getHours() + now.getMinutes() / 60;
  const isOpen = h >= o && h < c;
  openNow.textContent = isOpen ? `Sada otvoreno, do ${c === 24 ? "ponoći" : c + "h"}` : `Sada zatvoreno, otvaramo u ${String(o).padStart(2, "0")}h`;
  openNow.classList.toggle("is-open", isOpen);

  /* ================= Reservation ================= */
  // No server behind the site: the form checks the entry and opens the guest's
  // mail app with the reservation filled in. Change the address here.
  const RESERVE_EMAIL = "zdravo@zrno.rs";
  const MAX_GUESTS = 8;
  const DAYS = ["nedelja", "ponedeljak", "utorak", "sreda", "četvrtak", "petak", "subota"];
  const form = document.getElementById("reserveForm");
  const dateEl = form.elements.datum;
  const timeEl = form.elements.vreme;
  const note = document.getElementById("reserveNote");
  const guestsOut = document.getElementById("guestsOut");
  const guestsMinus = document.getElementById("guestsMinus");
  const guestsPlus = document.getElementById("guestsPlus");
  const guestsHint = document.getElementById("guestsHint");
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseDay = (v) => { const [y, m, d] = v.split("-").map(Number); return y && m && d ? new Date(y, m - 1, d) : null; };
  const today = iso(new Date());

  // Time slots follow the opening hours of the chosen day: every 30 min,
  // last one an hour before closing, and nothing in the past for today.
  function fillTimes() {
    const day = parseDay(dateEl.value);
    const keep = timeEl.value;
    timeEl.innerHTML = "";
    const slots = [];
    if (day && dateEl.value >= today) {
      const [open, close] = hours[day.getDay()];
      const t = new Date();
      const earliest = dateEl.value === today ? t.getHours() + t.getMinutes() / 60 + 0.5 : 0;
      for (let s = open; s <= close - 1; s += 0.5) if (s >= earliest) slots.push(`${pad(Math.floor(s))}:${s % 1 ? "30" : "00"}`);
    }
    if (!slots.length) {
      timeEl.add(new Option("Nema termina za taj dan", ""));
      timeEl.disabled = true;
      return;
    }
    timeEl.disabled = false;
    slots.forEach((s) => timeEl.add(new Option(s, s)));
    if (slots.includes(keep)) timeEl.value = keep;
  }
  dateEl.min = today;
  dateEl.value = today;
  fillTimes();
  // Late in the evening today has no slots left, so start from tomorrow.
  if (timeEl.disabled) { const t = new Date(); t.setDate(t.getDate() + 1); dateEl.value = iso(t); fillTimes(); }
  dateEl.addEventListener("change", () => { fillTimes(); showErr(dateEl, false); showErr(timeEl, false); });

  let guests = 2;
  const setGuests = (n) => {
    guests = Math.min(MAX_GUESTS, Math.max(1, n));
    guestsOut.textContent = guests;
    guestsMinus.disabled = guests === 1;
    guestsPlus.disabled = guests === MAX_GUESTS;
    guestsHint.classList.toggle("is-shown", guests === MAX_GUESTS);
  };
  guestsMinus.addEventListener("click", () => setGuests(guests - 1));
  guestsPlus.addEventListener("click", () => setGuests(guests + 1));
  setGuests(guests);

  function showErr(input, on) {
    input.setAttribute("aria-invalid", String(on));
    document.getElementById(input.getAttribute("aria-describedby")).hidden = !on;
  }
  ["ime", "telefon"].forEach((n) => form.elements[n].addEventListener("input", (e) => showErr(e.target, false)));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.ime, phone = form.elements.telefon;
    const day = parseDay(dateEl.value);
    const bad = [
      [dateEl, !day || dateEl.value < today],
      [timeEl, !timeEl.value],
      [name, !name.value.trim()],
      [phone, phone.value.replace(/\D/g, "").length < 6],
    ];
    bad.forEach(([el, on]) => showErr(el, on));
    const first = bad.find(([, on]) => on);
    if (first) {
      note.textContent = "Proveri označena polja.";
      note.className = "reserve__note field--wide is-err";
      first[0].focus();
      return;
    }
    const when = `${DAYS[day.getDay()]}, ${day.getDate()}.${day.getMonth() + 1}.${day.getFullYear()}. u ${timeEl.value}`;
    const people = guests === 1 ? "1 osoba" : guests < 5 ? `${guests} osobe` : `${guests} osoba`;
    const place = form.elements.lokal.value;
    const subject = `Rezervacija (${place.split(",")[0]}): ${when}, ${people}`;
    const body = [
      `Lokal: ${place}`,
      `Ime: ${name.value.trim()}`, `Telefon: ${phone.value.trim()}`,
      `Termin: ${when}`, `Broj osoba: ${guests}`, "", form.elements.napomena.value.trim(),
    ].join("\n");
    const link = document.createElement("a");
    link.href = `mailto:${RESERVE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    link.textContent = "otvori ga ovde";
    note.className = "reserve__note field--wide";
    note.textContent = "Otvara se tvoj mejl sa popunjenom rezervacijom. Pošalji ga, a mi ti potvrđujemo odgovorom. Ako se mejl nije otvorio, ";
    note.append(link, ".");
    link.click();
  });
})();
