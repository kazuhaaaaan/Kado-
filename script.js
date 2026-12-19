(() => {
  const cfg = window.BIRTHDAY_CONFIG || {};

  const els = {
    body: document.body,
    envelopeStage: document.getElementById("envelope-stage"),
    envelope: document.getElementById("envelope"),
    letterStage: document.getElementById("letter-stage"),
    stationeryCard: document.querySelector(".stationery-card"),
    wishStage: document.getElementById("wish-stage"),
    wishEyebrow: document.getElementById("wish-eyebrow"),
    wishTitle: document.getElementById("wish-title"),
    wishSubtitle: document.getElementById("wish-subtitle"),
    cakeBtn: document.getElementById("cake-btn"),
    wishStatus: document.getElementById("wish-status"),
    wishBtn: document.getElementById("wish-btn"),
    galleryStage: document.getElementById("gallery-stage"),
    badgeText: document.getElementById("badge-text"),
    recipientTag: document.getElementById("recipient-tag"),
    envelopeHint: document.getElementById("envelope-hint"),
    slipTitle: document.getElementById("slip-title"),
    letterDate: document.getElementById("letter-date"),
    heroName: document.getElementById("hero-name"),
    letterGreeting: document.getElementById("letter-greeting"),
    letterParagraphs: document.getElementById("letter-paragraphs"),
    letterClosing: document.getElementById("letter-closing"),
    senderName: document.getElementById("sender-name"),
    galleryEyebrow: document.getElementById("gallery-eyebrow"),
    galleryTitle: document.getElementById("gallery-title"),
    gallerySubtitle: document.getElementById("gallery-subtitle"),
    photoGrid: document.getElementById("photo-grid"),
    footerQuote: document.getElementById("footer-quote"),
    footerSignature: document.getElementById("footer-signature"),
    confettiBtn: document.getElementById("confetti-btn"),
    replayBtn: document.getElementById("replay-btn"),
    audioToggle: document.getElementById("audio-toggle"),
    audioLabel: document.querySelector(".audio-label"),
    confettiCanvas: document.getElementById("confetti-canvas"),
    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxDate: document.getElementById("lightbox-date"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxPrev: document.getElementById("lightbox-prev"),
    lightboxNext: document.getElementById("lightbox-next"),
  };

  let isOpened = false;
  let isCandleBlown = false;
  let wishTransitionTimer = null;
  let currentPhotoIndex = 0;
  let scrollObserver = null;

  /* =========================================================
     1. RENDER KONTEN DARI CONFIG.JS
  ========================================================= */
  function populateContent() {
    if (cfg.pageTitle) document.title = cfg.pageTitle;
    if (cfg.badgeText) els.badgeText.textContent = cfg.badgeText;
    if (cfg.recipientName) {
      els.recipientTag.textContent = `Untuk ${cfg.recipientName}`;
      els.heroName.textContent = cfg.recipientName;
      els.slipTitle.textContent = `Happy Birthday, ${cfg.recipientName}`;
    }
    if (cfg.envelopeHint) els.envelopeHint.textContent = cfg.envelopeHint;
    if (cfg.dateLabel) els.letterDate.textContent = cfg.dateLabel;
    if (cfg.letterGreeting) els.letterGreeting.textContent = cfg.letterGreeting;
    if (cfg.letterClosing) els.letterClosing.textContent = cfg.letterClosing;
    if (cfg.senderName) els.senderName.textContent = cfg.senderName;
    if (cfg.wishEyebrow) els.wishEyebrow.textContent = cfg.wishEyebrow;
    if (cfg.wishTitle) els.wishTitle.textContent = cfg.wishTitle;
    if (cfg.wishSubtitle) els.wishSubtitle.textContent = cfg.wishSubtitle;
    if (cfg.galleryEyebrow) els.galleryEyebrow.textContent = cfg.galleryEyebrow;
    if (cfg.galleryTitle) els.galleryTitle.textContent = cfg.galleryTitle;
    if (cfg.gallerySubtitle) els.gallerySubtitle.textContent = cfg.gallerySubtitle;
    if (cfg.footerQuote) els.footerQuote.textContent = cfg.footerQuote;
    if (cfg.footerSignature) els.footerSignature.textContent = cfg.footerSignature;

    els.letterParagraphs.innerHTML = "";
    (cfg.letterParagraphs || []).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      els.letterParagraphs.appendChild(p);
    });

    renderGallery();
  }

  function renderGallery() {
    const photos = cfg.photos || [];
    const tilts = [-2.2, 1.8, -1.4, 2.1, -1.9, 1.5];
    els.photoGrid.innerHTML = "";

    photos.forEach((photo, index) => {
      const card = document.createElement("article");
      card.className = "polaroid-card reveal-on-scroll";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Buka foto: ${photo.caption || `Kenangan ${index + 1}`}`);
      card.style.setProperty("--tilt", `${tilts[index % tilts.length]}deg`);
      card.style.transitionDelay = `${(index % 3) * 80}ms`;

      const tape = document.createElement("span");
      tape.className = "polaroid-tape";
      tape.setAttribute("aria-hidden", "true");

      const media = document.createElement("div");
      media.className = "polaroid-media";

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt || photo.caption || `Foto kenangan ${index + 1}`;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        img.alt = "Foto tidak ditemukan — cek path di config.js";
      });

      media.appendChild(img);

      const meta = document.createElement("div");
      meta.className = "polaroid-meta";

      if (photo.date) {
        const dateEl = document.createElement("span");
        dateEl.className = "polaroid-date";
        dateEl.textContent = photo.date;
        meta.appendChild(dateEl);
      }

      const captionEl = document.createElement("p");
      captionEl.className = "polaroid-caption";
      captionEl.textContent = photo.caption || "";
      meta.appendChild(captionEl);

      card.append(tape, media, meta);
      card.addEventListener("click", () => openLightbox(index));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(index);
        }
      });

      els.photoGrid.appendChild(card);
    });
  }

  /* =========================================================
     2. ANIMASI BUKA AMPLOP -> SURAT -> GALERI
  ========================================================= */
  function openEnvelope() {
    if (isOpened) return;
    isOpened = true;

    els.envelope.classList.add("is-opening");
    els.envelope.setAttribute("aria-expanded", "true");

    // Mulai melodi lembut saat user mengklik amplop
    musicBox.start();

    window.setTimeout(() => {
      els.envelopeStage.classList.add("is-leaving");
    }, 950);

    window.setTimeout(() => {
      els.envelopeStage.classList.add("is-hidden");
      els.envelopeStage.classList.remove("is-entering");
      els.letterStage.classList.add("is-visible");
      els.letterStage.setAttribute("aria-hidden", "false");
      // Gallery disembunyikan sesuai permintaan
      // els.galleryStage.classList.add("is-visible");
      // els.galleryStage.setAttribute("aria-hidden", "false");
      els.body.classList.remove("is-locked");

      window.scrollTo(0, 0);

      requestAnimationFrame(() => {
        els.stationeryCard.classList.add("is-revealed");
        revealParagraphs();
        confetti.burst(130);
      });
    }, 1450);
  }

  function revealParagraphs() {
    const paragraphs = els.letterParagraphs.querySelectorAll("p");
    paragraphs.forEach((p, idx) => {
      p.classList.remove("is-shown");
      window.setTimeout(() => {
        p.classList.add("is-shown");
      }, 260 + idx * 240);
    });
  }

  function resetEnvelope() {
    isOpened = false;
    window.clearTimeout(wishTransitionTimer);
    window.scrollTo({ top: 0, behavior: "smooth" });

    window.setTimeout(() => {
      els.stationeryCard.classList.remove("is-revealed");
      els.letterStage.classList.remove("is-visible");
      els.letterStage.setAttribute("aria-hidden", "true");
      els.galleryStage.classList.remove("is-visible");
      els.galleryStage.setAttribute("aria-hidden", "true");

      els.envelope.classList.remove("is-opening");
      els.envelope.setAttribute("aria-expanded", "false");
      els.envelopeStage.classList.add("is-hidden");
      els.envelopeStage.classList.remove("is-leaving", "is-entering");
      els.envelopeStage.setAttribute("aria-hidden", "true");

      setCandleState(false);
      els.wishStage.classList.remove("is-hidden", "is-leaving");
      els.wishStage.setAttribute("aria-hidden", "false");
      els.body.classList.add("is-locked");

      document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
        el.classList.remove("is-in-view");
      });
      els.letterParagraphs.querySelectorAll("p").forEach((p) => {
        p.classList.remove("is-shown");
      });
    }, 350);
  }

  /* =========================================================
     3. SCROLL REVEAL UNTUK GALERI FOTO
  ========================================================= */
  function setupScrollReveal() {
    if (scrollObserver) scrollObserver.disconnect();

    const targets = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in-view"));
      return;
    }

    scrollObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => scrollObserver.observe(el));
  }

  /* =========================================================
     4. LIGHTBOX MODAL FOTO
  ========================================================= */
  function openLightbox(index) {
    const photos = cfg.photos || [];
    if (!photos.length) return;

    currentPhotoIndex = (index + photos.length) % photos.length;
    const item = photos[currentPhotoIndex];

    els.lightboxImg.src = item.src;
    els.lightboxImg.alt = item.alt || item.caption || "Foto kenangan";
    els.lightboxDate.textContent = item.date || "";
    els.lightboxCaption.textContent = item.caption || "";

    els.lightbox.classList.add("is-open");
    els.lightbox.setAttribute("aria-hidden", "false");
    els.lightboxClose.focus();
  }

  function closeLightbox() {
    els.lightbox.classList.remove("is-open");
    els.lightbox.setAttribute("aria-hidden", "true");
  }

  function stepLightbox(delta) {
    openLightbox(currentPhotoIndex + delta);
  }

  /* =========================================================
     5. KONFETI CANVAS
  ========================================================= */
  const confetti = (() => {
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext("2d");
    const colors = ["#c35a3f", "#c9a15a", "#e8b49a", "#7f9a78", "#f3d9b1"];
    let particles = [];
    let rafId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function burst(count = 100) {
      resize();
      musicBox.playPartyHorn();
      const originX = window.innerWidth / 2;
      const originY = window.innerHeight * 0.34;

      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = 4 + Math.random() * 8.5;
        particles.push({
          x: originX + (Math.random() - 0.5) * 120,
          y: originY + (Math.random() - 0.5) * 40,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 5,
          color: colors[i % colors.length],
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.18,
          alpha: 1,
        });
      }

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function tick() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      particles = particles.filter((p) => p.y < window.innerHeight + 30 && p.alpha > 0.02);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.19; // gravitasi lembut
        p.vx *= 0.99;
        p.rot += p.vRot;
        if (p.y > window.innerHeight * 0.72) {
          p.alpha -= 0.018;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }

    window.addEventListener("resize", resize);
    return { burst };
  })();

  /* =========================================================
     6. MUSIK LATAR FELT PIANO / MP3 (WEB AUDIO API)
  ========================================================= */
  const musicBox = (() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    let ctx = null;
    let masterGain = null;
    let dryBus = null;
    let wetSend = null;
    let customAudio = null;
    let isPlaying = false;
    let timerId = null;
    let stepIndex = 0;

    // Pola 8-bar felt-piano hangat (Fmaj7 - G6 - Em7 - Am7 - Dm7 - G7 - Cmaj7 - Cmaj9)
    // Tiap item: array nada [freqHz, durasiDetik, volume] pada grid ketukan stabil
    const romanticPattern = [
      // Bar 1: Fmaj7
      [[174.61, 1.9, 0.42], [440.0, 1.4, 0.65]],
      [[261.63, 1.1, 0.3]],
      [[329.63, 1.0, 0.32]],
      [[440.0, 0.9, 0.28], [523.25, 1.1, 0.68]],
      [[261.63, 0.9, 0.28]],
      [[329.63, 0.9, 0.3]],
      [[659.25, 1.3, 0.7]],
      [[440.0, 0.8, 0.26]],

      // Bar 2: G6
      [[196.0, 1.9, 0.42], [587.33, 1.4, 0.68]],
      [[293.66, 1.1, 0.3]],
      [[329.63, 1.0, 0.3]],
      [[493.88, 1.1, 0.64]],
      [[293.66, 0.9, 0.26]],
      [[329.63, 0.9, 0.28]],
      [[392.0, 1.2, 0.6]],
      [[493.88, 0.8, 0.24]],

      // Bar 3: Em7
      [[164.81, 1.9, 0.4], [392.0, 1.2, 0.62]],
      [[246.94, 1.1, 0.28]],
      [[293.66, 1.0, 0.3], [493.88, 1.0, 0.64]],
      [[392.0, 0.9, 0.28]],
      [[587.33, 1.0, 0.66]],
      [[293.66, 0.9, 0.26]],
      [[659.25, 1.3, 0.7]],
      [[392.0, 0.8, 0.24]],

      // Bar 4: Am7
      [[220.0, 1.9, 0.42], [523.25, 1.7, 0.68]],
      [[329.63, 1.1, 0.28]],
      [[392.0, 1.0, 0.3]],
      [[523.25, 0.8, 0.25]],
      [[440.0, 1.4, 0.62]],
      [[329.63, 0.9, 0.26]],
      [[392.0, 0.9, 0.28]],
      [[440.0, 0.8, 0.22]],

      // Bar 5: Dm7
      [[146.83, 1.9, 0.42], [349.23, 1.1, 0.62]],
      [[220.0, 1.1, 0.28]],
      [[261.63, 1.0, 0.3], [440.0, 1.0, 0.64]],
      [[349.23, 0.9, 0.26]],
      [[523.25, 1.0, 0.66]],
      [[261.63, 0.9, 0.26]],
      [[587.33, 1.2, 0.68]],
      [[349.23, 0.8, 0.24]],

      // Bar 6: G7sus4 -> G7
      [[196.0, 1.9, 0.42], [523.25, 1.3, 0.66]],
      [[293.66, 1.1, 0.28]],
      [[349.23, 1.0, 0.3]],
      [[493.88, 1.2, 0.64]],
      [[293.66, 0.9, 0.26]],
      [[349.23, 0.9, 0.28]],
      [[440.0, 1.2, 0.62]],
      [[293.66, 0.8, 0.22]],

      // Bar 7: Cmaj7
      [[130.81, 2.0, 0.44], [392.0, 1.3, 0.64]],
      [[196.0, 1.1, 0.28]],
      [[246.94, 1.0, 0.3]],
      [[329.63, 0.9, 0.28], [659.25, 1.2, 0.68]],
      [[196.0, 0.9, 0.25]],
      [[246.94, 0.9, 0.28]],
      [[587.33, 1.3, 0.64]],
      [[329.63, 0.8, 0.24]],

      // Bar 8: Cmaj9 (penutup lembut)
      [[130.81, 2.2, 0.42], [523.25, 1.8, 0.68]],
      [[196.0, 1.2, 0.28]],
      [[293.66, 1.1, 0.3]],
      [[329.63, 1.1, 0.28]],
      [[392.0, 1.5, 0.56]],
      [[293.66, 1.0, 0.24]],
      [],
      [],
    ];

    // Aransemen "Happy Birthday" piano lembut 3/4 dalam nada F Mayor (grid 1/8 beat)
    const birthdayPattern = [
      // Pickup: C4 - C4
      [[261.63, 0.45, 0.6]],
      [[261.63, 0.45, 0.58]],
      // Bar 1 (F): D4 - C4 - F4
      [[174.61, 1.6, 0.4], [293.66, 0.8, 0.64]],
      [[261.63, 0.7, 0.26]],
      [[261.63, 0.8, 0.62]],
      [[349.23, 0.7, 0.26]],
      [[349.23, 0.9, 0.68]],
      [[220.0, 0.7, 0.25]],
      // Bar 2 (C7): E4... C4 - C4
      [[130.81, 1.6, 0.4], [329.63, 1.5, 0.66]],
      [[196.0, 0.8, 0.25]],
      [[293.66, 0.8, 0.26]],
      [[233.08, 0.8, 0.24]],
      [[261.63, 0.45, 0.58]],
      [[261.63, 0.45, 0.56]],
      // Bar 3 (C7): D4 - C4 - G4
      [[130.81, 1.6, 0.4], [293.66, 0.8, 0.64]],
      [[233.08, 0.7, 0.24]],
      [[261.63, 0.8, 0.62]],
      [[329.63, 0.7, 0.25]],
      [[392.0, 0.9, 0.68]],
      [[261.63, 0.7, 0.24]],
      // Bar 4 (F): F4... C4 - C4
      [[174.61, 1.7, 0.42], [349.23, 1.6, 0.68]],
      [[261.63, 0.8, 0.26]],
      [[349.23, 0.8, 0.26]],
      [[440.0, 0.8, 0.24]],
      [[261.63, 0.45, 0.58]],
      [[261.63, 0.45, 0.56]],
      // Bar 5 (F7 -> Bb): C5 - A4 - F4
      [[174.61, 1.6, 0.42], [523.25, 0.9, 0.72]],
      [[261.63, 0.7, 0.26]],
      [[440.0, 0.85, 0.68]],
      [[349.23, 0.7, 0.25]],
      [[349.23, 0.85, 0.64]],
      [[220.0, 0.7, 0.24]],
      // Bar 6 (Bb): E4 - D4... Bb4 - Bb4
      [[233.08, 1.5, 0.4], [329.63, 0.8, 0.64]],
      [[293.66, 0.7, 0.26]],
      [[293.66, 1.2, 0.62]],
      [[349.23, 0.7, 0.24]],
      [[466.16, 0.45, 0.64]],
      [[466.16, 0.45, 0.6]],
      // Bar 7 (F/C -> C7): A4 - F4 - G4
      [[174.61, 1.5, 0.4], [440.0, 0.85, 0.68]],
      [[261.63, 0.7, 0.25]],
      [[349.23, 0.85, 0.64]],
      [[220.0, 0.7, 0.25]],
      [[392.0, 0.9, 0.66]],
      [[261.63, 0.7, 0.25]],
      // Bar 8 (F): F4
      [[174.61, 2.1, 0.44], [349.23, 2.0, 0.7]],
      [[261.63, 1.1, 0.28]],
      [[349.23, 1.1, 0.28]],
      [[440.0, 1.1, 0.25]],
      [],
      [],
    ];

    function updateUI() {
      els.audioToggle.classList.toggle("is-playing", isPlaying);
      els.audioLabel.textContent = isPlaying ? "Musik: Nyala" : "Musik: Mati";
    }

    function ensureAudioGraph() {
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume();
      if (masterGain) return;

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.42;
      masterGain.connect(ctx.destination);

      const toneFilter = ctx.createBiquadFilter();
      toneFilter.type = "lowpass";
      toneFilter.frequency.value = 2200;
      toneFilter.Q.value = 0.5;
      toneFilter.connect(masterGain);

      dryBus = toneFilter;

      // Ruang gema hangat (delay + filter rendah) agar nada terasa lega & lembut
      const delay = ctx.createDelay(1.0);
      delay.delayTime.value = 0.34;

      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = "lowpass";
      delayFilter.frequency.value = 1250;

      const feedback = ctx.createGain();
      feedback.gain.value = 0.28;

      const wetGain = ctx.createGain();
      wetGain.gain.value = 0.32;

      wetSend = ctx.createGain();
      wetSend.gain.value = 1.0;

      wetSend.connect(delay);
      delay.connect(delayFilter);
      delayFilter.connect(feedback);
      feedback.connect(delay);
      delayFilter.connect(wetGain);
      wetGain.connect(masterGain);
    }

    function playWarmPianoNote(freq, dur, velocity = 0.5) {
      if (!ctx || !dryBus || !wetSend) return;
      const now = ctx.currentTime;
      const level = 0.14 * velocity;

      // Fundamental hangat + harmonik oktaf lembut seperti felt piano / celesta
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      const gain2 = ctx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, now);

      osc2.type = "sine";
      osc2.frequency.setValueAtTime(freq * 2, now);

      gain1.gain.setValueAtTime(0.0001, now);
      gain1.gain.linearRampToValueAtTime(level, now + 0.018);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      gain2.gain.setValueAtTime(0.0001, now);
      gain2.gain.linearRampToValueAtTime(level * 0.18, now + 0.012);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(dur * 0.55, 0.7));

      osc1.connect(gain1);
      osc2.connect(gain2);
      gain1.connect(dryBus);
      gain2.connect(dryBus);
      gain1.connect(wetSend);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + dur + 0.05);
      osc2.stop(now + dur + 0.05);
    }

    function getActiveScore() {
      const theme = (cfg.musicTheme || "romantic").toLowerCase();
      if (theme === "birthday") {
        return { pattern: birthdayPattern, stepMs: 320 };
      }
      return { pattern: romanticPattern, stepMs: 370 };
    }

    function scheduleNext() {
      if (!isPlaying) return;
      const { pattern, stepMs } = getActiveScore();
      const chord = pattern[stepIndex] || [];

      chord.forEach(([freq, dur, vel]) => {
        playWarmPianoNote(freq, dur, vel);
      });

      stepIndex = (stepIndex + 1) % pattern.length;
      timerId = window.setTimeout(scheduleNext, stepMs);
    }

    function startSynth() {
      if (!AudioCtx) return;
      ensureAudioGraph();
      isPlaying = true;
      stepIndex = 0;
      updateUI();
      scheduleNext();
    }

    function start() {
      if (isPlaying) return;

      if (cfg.musicSrc) {
        if (!customAudio) {
          customAudio = new Audio(cfg.musicSrc);
          customAudio.loop = true;
          customAudio.volume = 0.45;
          customAudio.addEventListener("error", () => {
            customAudio = null;
            if (isPlaying) startSynth();
          });
        }
        isPlaying = true;
        updateUI();
        customAudio.play().catch(() => {
          isPlaying = false;
          startSynth();
        });
        return;
      }

      startSynth();
    }

    function stop() {
      isPlaying = false;
      window.clearTimeout(timerId);
      if (customAudio) {
        customAudio.pause();
      }
      updateUI();
    }

    function playBrassNote(freq, startOffset, dur, velocity = 0.75) {
      if (!ctx || !masterGain || !wetSend) return;
      const t0 = ctx.currentTime + startOffset;

      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      const oscBody = ctx.createOscillator();

      oscA.type = "sawtooth";
      oscB.type = "sawtooth";
      oscBody.type = "triangle";

      oscA.frequency.setValueAtTime(freq, t0);
      oscB.frequency.setValueAtTime(freq, t0);
      oscBody.frequency.setValueAtTime(freq, t0);

      oscA.detune.setValueAtTime(-7, t0);
      oscB.detune.setValueAtTime(7, t0);

      // Filter menyapu naik cepat memberi karakter "tiupan" terompet brass
      const brassFilter = ctx.createBiquadFilter();
      brassFilter.type = "lowpass";
      brassFilter.Q.value = 1.8;
      brassFilter.frequency.setValueAtTime(480, t0);
      brassFilter.frequency.exponentialRampToValueAtTime(2400, t0 + 0.04);
      brassFilter.frequency.exponentialRampToValueAtTime(1450, t0 + dur);

      const noteGain = ctx.createGain();
      const peak = 0.11 * velocity;
      noteGain.gain.setValueAtTime(0.0001, t0);
      noteGain.gain.linearRampToValueAtTime(peak, t0 + 0.018);
      noteGain.gain.setValueAtTime(peak * 0.85, t0 + dur * 0.65);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      oscA.connect(brassFilter);
      oscB.connect(brassFilter);
      oscBody.connect(brassFilter);
      brassFilter.connect(noteGain);

      noteGain.connect(masterGain);
      noteGain.connect(wetSend);

      oscA.start(t0);
      oscB.start(t0);
      oscBody.start(t0);
      oscA.stop(t0 + dur + 0.04);
      oscB.stop(t0 + dur + 0.04);
      oscBody.stop(t0 + dur + 0.04);
    }

    function playPopperBurst() {
      if (!ctx || !masterGain || !wetSend) return;
      const t0 = ctx.currentTime;
      const length = Math.floor(ctx.sampleRate * 0.07);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.28));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = "bandpass";
      bandpass.frequency.setValueAtTime(1100, t0);
      bandpass.Q.value = 0.9;

      const popGain = ctx.createGain();
      popGain.gain.setValueAtTime(0.24, t0);
      popGain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.065);

      noise.connect(bandpass);
      bandpass.connect(popGain);
      popGain.connect(masterGain);
      popGain.connect(wetSend);
      noise.start(t0);
    }

    function playPartyHorn() {
      if (!AudioCtx) return;
      ensureAudioGraph();

      playPopperBurst();

      // Fanfare terompet pesta: "pop! ta-da-da-daaa!"
      playBrassNote(523.25, 0.02, 0.11, 0.72); // C5
      playBrassNote(659.25, 0.13, 0.11, 0.78); // E5
      playBrassNote(783.99, 0.24, 0.13, 0.85); // G5
      playBrassNote(1046.5, 0.38, 0.58, 0.95); // C6
      // Harmoni chord di akhir fanfare
      playBrassNote(523.25, 0.38, 0.52, 0.45);
      playBrassNote(659.25, 0.38, 0.52, 0.42);
    }

    function playBlowOut() {
      if (!AudioCtx) return;
      ensureAudioGraph();
      const t0 = ctx.currentTime;
      const length = Math.floor(ctx.sampleRate * 0.34);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        const env = Math.sin((i / length) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(750, t0);
      filter.frequency.exponentialRampToValueAtTime(340, t0 + 0.32);
      filter.Q.value = 1.2;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.33);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      noise.start(t0);
    }

    function toggle() {
      if (isPlaying) {
        stop();
      } else {
        start();
      }
    }

    return { start, stop, toggle, playPartyHorn, playBlowOut };
  })();

  /* =========================================================
     6B. LILIN INTERAKTIF (MAKE A WISH) -> MUNCULKAN AMPLOP
  ========================================================= */
  function setCandleState(blown) {
    isCandleBlown = blown;
    els.cakeBtn.classList.toggle("is-blown", blown);
    els.wishStatus.classList.toggle("is-shown", blown);
    els.wishStatus.textContent = blown
      ? (cfg.wishGrantedText || "✨ Lilin sudah padam — ada surat spesial untukmu!")
      : "";
    els.wishBtn.textContent = blown ? "✉️ Buka Surat Sekarang →" : "🕯️ Tiup Lilin";
    els.cakeBtn.setAttribute(
      "aria-label",
      blown ? "Lilin sudah padam" : "Klik untuk meniup lilin ulang tahun"
    );
  }

  function revealEnvelopeFromCake() {
    window.clearTimeout(wishTransitionTimer);
    els.wishStage.classList.add("is-leaving");

    window.setTimeout(() => {
      els.wishStage.classList.add("is-hidden");
      els.wishStage.setAttribute("aria-hidden", "true");
      els.envelopeStage.classList.remove("is-hidden");
      els.envelopeStage.classList.add("is-entering");
      els.envelopeStage.setAttribute("aria-hidden", "false");
    }, 550);
  }

  function handleCandleToggle() {
    if (isCandleBlown) {
      revealEnvelopeFromCake();
      return;
    }

    setCandleState(true);
    musicBox.playBlowOut();
    musicBox.start();

    window.setTimeout(() => {
      confetti.burst(110);
    }, 240);

    wishTransitionTimer = window.setTimeout(revealEnvelopeFromCake, 2100);
  }

  /* =========================================================
     7. EVENT LISTENERS
  ========================================================= */
  function init() {
    populateContent();

    els.envelope.addEventListener("click", openEnvelope);
    els.envelope.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openEnvelope();
      }
    });

    els.confettiBtn.addEventListener("click", () => confetti.burst(95));
    els.cakeBtn.addEventListener("click", handleCandleToggle);
    els.wishBtn.addEventListener("click", handleCandleToggle);
    els.replayBtn.addEventListener("click", resetEnvelope);
    els.audioToggle.addEventListener("click", musicBox.toggle);

    els.lightboxClose.addEventListener("click", closeLightbox);
    els.lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    els.lightboxNext.addEventListener("click", () => stepLightbox(1));

    els.lightbox.addEventListener("click", (event) => {
      if (event.target === els.lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (!els.lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
    });
  }

  init();
})();
