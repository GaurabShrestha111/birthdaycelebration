/**
 * =========================================================================
 *  SAYA — Story Interactions, Cinematic Intro, 3D Cake, Flip Cards,
 *  Timeline, Digital Love Letter Typing & Final Surprise
 * =========================================================================
 */

(function () {
  "use strict";

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function reasonEmblemSVG(type) {
    const map = {
      spark: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M18 4l2.8 10.2L31 17l-10.2 2.8L18 30l-2.8-10.2L5 17l10.2-2.8L18 4Z"/></svg>`,
      infinity: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12.5 23c-3 0-5.5-2.2-5.5-5s2.5-5 5.5-5c4.5 0 6.5 10 11 10 3 0 5.5-2.2 5.5-5s-2.5-5-5.5-5c-4.5 0-6.5 10-11 10Z"/></svg>`,
      moon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M23.5 8a10 10 0 1 0 4.5 17.5 8.5 8.5 0 1 1-4.5-17.5Z"/></svg>`,
      flower: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="18" cy="18" r="3"/><circle cx="18" cy="10" r="4"/><circle cx="18" cy="26" r="4"/><circle cx="10" cy="18" r="4"/><circle cx="26" cy="18" r="4"/></svg>`,
      star: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M18 5l3.6 7.5 8.4 1.2-6 5.8 1.4 8.3-7.4-4-7.4 4 1.4-8.3-6-5.8 8.4-1.2L18 5Z" stroke-linejoin="round"/></svg>`,
      diamond: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M18 5l11 13-11 13L7 18 18 5Z" stroke-linejoin="round"/><circle cx="18" cy="18" r="2.2"/></svg>`,
    };
    return map[type] || map.spark;
  }

  /* -----------------------------------------------------------------------
   * 1. Preloader & Cinematic Intro (Scene 1 -> Scene 2 -> Enter Universe)
   * ----------------------------------------------------------------------- */
  function initIntro({ fx, onEnterComplete }) {
    const cfgIntro = window.SAYA_CONFIG?.intro || {};
    const preloader = document.getElementById("preloader");
    const preloaderFill = document.getElementById("preloader-fill");
    const introOverlay = document.getElementById("intro-overlay");
    const scene1 = document.getElementById("intro-scene-1");
    const sceneLock = document.getElementById("intro-scene-lock");
    const scene2 = document.getElementById("intro-scene-2");
    const line1 = document.getElementById("scene1-line1");
    const line1Ne = document.getElementById("scene1-line1-ne");
    const line2 = document.getElementById("scene1-line2");
    const line2Ne = document.getElementById("scene1-line2-ne");
    const continueBtn = document.getElementById("intro-continue-btn");
    const controls = scene1 ? scene1.querySelector(".intro-scene-controls") : null;
    const lockForm = document.getElementById("intro-lock-form");
    const lockInput = document.getElementById("intro-password-input");
    const lockLabel = document.getElementById("lock-label");
    const lockError = document.getElementById("lock-error");
    const lockToggleVis = document.getElementById("lock-toggle-vis");
    const lockSubmitLabel = document.getElementById("lock-submit-label");
    const envelopeBtn = document.getElementById("intro-envelope-btn");
    const enterBtn = document.getElementById("enter-universe-btn");
    const veil = document.getElementById("transition-veil");

    const requiredPassword = String(cfgIntro.passwordCode || "9740281251").replace(/\D/g, "");
    if (lockLabel && cfgIntro.passwordPrompt) lockLabel.textContent = cfgIntro.passwordPrompt;
    if (lockInput && cfgIntro.passwordPlaceholder) lockInput.placeholder = cfgIntro.passwordPlaceholder;
    if (lockSubmitLabel && cfgIntro.passwordButton) lockSubmitLabel.textContent = cfgIntro.passwordButton;

    let timers = [];
    let isEntering = false;
    let isUnlocked = false;

    function clearTimers() {
      timers.forEach(clearTimeout);
      timers = [];
    }

    function later(fn, ms) {
      timers.push(setTimeout(fn, ms));
    }

    function showPasswordGate() {
      clearTimers();
      if (isUnlocked) {
        showScene2();
        return;
      }
      if (scene1) {
        scene1.classList.remove("is-active");
        scene1.setAttribute("aria-hidden", "true");
      }
      if (scene2) {
        scene2.classList.remove("is-active");
        scene2.setAttribute("aria-hidden", "true");
      }
      if (sceneLock) {
        sceneLock.classList.add("is-active");
        sceneLock.setAttribute("aria-hidden", "false");
      }
      if (lockError) lockError.textContent = "";
      setTimeout(() => {
        if (lockInput) lockInput.focus();
      }, 360);
    }

    function showScene2() {
      if (!isUnlocked) {
        showPasswordGate();
        return;
      }
      clearTimers();
      if (scene1) {
        scene1.classList.remove("is-active");
        scene1.setAttribute("aria-hidden", "true");
      }
      if (sceneLock) {
        sceneLock.classList.remove("is-active");
        sceneLock.setAttribute("aria-hidden", "true");
      }
      if (scene2) {
        scene2.classList.add("is-active");
        scene2.setAttribute("aria-hidden", "false");
      }
    }

    function startScene1() {
      clearTimers();
      isEntering = false;
      if (envelopeBtn) envelopeBtn.classList.remove("is-opening");
      if (line1) line1.classList.remove("is-revealed");
      if (line1Ne) line1Ne.classList.remove("is-revealed");
      if (line2) line2.classList.remove("is-revealed");
      if (line2Ne) line2Ne.classList.remove("is-revealed");
      if (controls) controls.classList.remove("is-revealed");

      if (sceneLock) {
        sceneLock.classList.remove("is-active");
        sceneLock.setAttribute("aria-hidden", "true");
      }
      if (scene2) {
        scene2.classList.remove("is-active");
        scene2.setAttribute("aria-hidden", "true");
      }
      if (scene1) {
        scene1.classList.add("is-active");
        scene1.setAttribute("aria-hidden", "false");
      }

      if (window.SayaAnimations?.prefersReducedMotion) {
        [line1, line1Ne, line2, line2Ne, controls].forEach((el) => el && el.classList.add("is-revealed"));
        return;
      }

      later(() => {
        if (line1) line1.classList.add("is-revealed");
        if (line1Ne) line1Ne.classList.add("is-revealed");
      }, 420);

      later(() => {
        if (line2) line2.classList.add("is-revealed");
        if (line2Ne) line2Ne.classList.add("is-revealed");
      }, 2200);

      later(() => {
        if (controls) controls.classList.add("is-revealed");
      }, 3200);
    }

    function finishIntro(withCelebration) {
      if (!isUnlocked) {
        showPasswordGate();
        return;
      }
      if (isEntering) return;
      isEntering = true;
      clearTimers();

      if (withCelebration && envelopeBtn) {
        envelopeBtn.classList.add("is-opening");
      }

      const waitBeforeVeil = withCelebration ? 680 : 0;
      later(() => {
        if (veil) veil.classList.add("is-active");
      }, waitBeforeVeil);

      later(() => {
        document.body.classList.remove("is-locked");
        if (introOverlay) introOverlay.classList.add("is-hidden-intro");
        document.body.classList.remove("is-intro-active");
        document.body.classList.add("hero-revealed");
        window.scrollTo({ top: 0, behavior: "auto" });
      }, waitBeforeVeil + 420);

      later(() => {
        if (veil) veil.classList.remove("is-active");
        if (withCelebration && fx) fx.celebrate("medium");
        if (typeof onEnterComplete === "function") onEnterComplete();
      }, waitBeforeVeil + 720);
    }

    function replayExperience() {
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (veil) veil.classList.add("is-active");
      setTimeout(() => {
        document.body.classList.add("is-intro-active");
        document.body.classList.remove("hero-revealed");
        if (introOverlay) introOverlay.classList.remove("is-hidden-intro");
        startScene1();
        if (veil) veil.classList.remove("is-active");
      }, 520);
    }

    // Smooth quick preloader completion
    function runPreloader() {
      if (!preloader || !preloaderFill) {
        startScene1();
        return;
      }
      if (window.SayaAnimations?.prefersReducedMotion) {
        preloaderFill.style.width = "100%";
        preloader.classList.add("is-done");
        startScene1();
        return;
      }
      let p = 0;
      const iv = setInterval(() => {
        p += 18 + Math.random() * 14;
        if (p >= 100) {
          p = 100;
          preloaderFill.style.width = "100%";
          clearInterval(iv);
          setTimeout(() => {
            preloader.classList.add("is-done");
            startScene1();
          }, 260);
        } else {
          preloaderFill.style.width = p.toFixed(0) + "%";
        }
      }, 115);
    }

    if (lockToggleVis && lockInput) {
      lockToggleVis.addEventListener("click", () => {
        const show = lockInput.type === "password";
        lockInput.type = show ? "text" : "password";
        lockToggleVis.textContent = show ? "Hide" : "Show";
        lockToggleVis.setAttribute("aria-label", show ? "Hide password" : "Show password");
      });
    }

    if (lockForm && lockInput) {
      lockForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const entered = lockInput.value.replace(/\D/g, "");
        if (entered === requiredPassword) {
          isUnlocked = true;
          if (lockError) lockError.textContent = "";
          lockForm.classList.remove("is-shaking");
          document.body.classList.remove("is-locked");
          showScene2();
        } else {
          if (lockError) {
            lockError.textContent =
              cfgIntro.passwordError || "That doesn't look right, Babe — please enter your NTC number.";
          }
          lockForm.classList.remove("is-shaking");
          void lockForm.offsetWidth; // trigger reflow to replay shake
          lockForm.classList.add("is-shaking");
          lockInput.focus();
          lockInput.select();
        }
      });
    }

    if (continueBtn) continueBtn.addEventListener("click", showPasswordGate);
    if (envelopeBtn) envelopeBtn.addEventListener("click", () => finishIntro(true));
    if (enterBtn) enterBtn.addEventListener("click", () => finishIntro(true));

    runPreloader();

    return { replayExperience };
  }

  /* -----------------------------------------------------------------------
   * 2. Interactive 3D Birthday Cake
   * ----------------------------------------------------------------------- */
  function initCake({ fx, notify }) {
    const section = document.getElementById("cake");
    const cake3d = document.getElementById("cake-3d");
    const scene = document.getElementById("cake-scene");
    const candles = Array.from(document.querySelectorAll("#cake-candles .candle"));
    const blowBtn = document.getElementById("cake-blow-btn");
    const relightBtn = document.getElementById("cake-relight-btn");
    const hint = document.getElementById("cake-hint");
    const prompt = document.getElementById("cake-prompt");

    if (!section || !cake3d) return;

    let isBlown = false;

    // Subtle 3D tilt following cursor inside cake stage
    if (scene && !window.SayaAnimations?.prefersReducedMotion) {
      scene.addEventListener("pointermove", (e) => {
        const rect = scene.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
        cake3d.style.setProperty("--cake-ry", `${(nx * 20).toFixed(1)}deg`);
        cake3d.style.setProperty("--cake-rx", `${(6 - ny * 12).toFixed(1)}deg`);
      });
      scene.addEventListener("pointerleave", () => {
        cake3d.style.setProperty("--cake-ry", "0deg");
        cake3d.style.setProperty("--cake-rx", "6deg");
      });
    }

    function blowOut() {
      if (isBlown) return;
      isBlown = true;

      candles.forEach((candle, idx) => {
        setTimeout(() => {
          candle.classList.add("is-out", "is-smoking");
          setTimeout(() => candle.classList.remove("is-smoking"), 2600);
        }, idx * 140);
      });

      const totalDelay = candles.length * 140 + 260;
      setTimeout(() => {
        section.classList.add("is-wished");
        if (hint) hint.textContent = "Wish made with all our love ♡";
        if (prompt) prompt.style.opacity = "0.5";
        if (blowBtn) blowBtn.classList.add("is-hidden");
        if (relightBtn) relightBtn.classList.remove("is-hidden");
        if (fx) fx.celebrate("grand");
        notify("May all your beautiful wishes come true, Babe.");
      }, totalDelay);
    }

    function relight() {
      isBlown = false;
      section.classList.remove("is-wished");
      candles.forEach((candle) => {
        candle.classList.remove("is-out", "is-smoking");
      });
      if (hint) hint.textContent = window.SAYA_CONFIG?.cake?.hint || "Tap the cake to blow out the candles";
      if (prompt) prompt.style.opacity = "1";
      if (blowBtn) blowBtn.classList.remove("is-hidden");
      if (relightBtn) relightBtn.classList.add("is-hidden");
    }

    cake3d.addEventListener("click", blowOut);
    cake3d.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        blowOut();
      }
    });
    if (blowBtn) blowBtn.addEventListener("click", blowOut);
    if (relightBtn) relightBtn.addEventListener("click", relight);
  }

  /* -----------------------------------------------------------------------
   * 3. The Smile Chapter — Emotional Sequenced Reveal
   * ----------------------------------------------------------------------- */
  function initSmileChapter() {
    const cfg = window.SAYA_CONFIG?.smile;
    const section = document.getElementById("smile");
    const bg = document.getElementById("smile-photo-bg");
    const l1 = document.getElementById("smile-line-1");
    const l2 = document.getElementById("smile-line-2");
    const l3 = document.getElementById("smile-line-3");
    const lne = document.getElementById("smile-line-ne");
    const replayBtn = document.getElementById("smile-replay-btn");

    if (!section || !cfg) return;

    // Optional real background photo from config.js (never random face)
    if (bg && cfg.backgroundPhoto) {
      bg.style.backgroundImage = `url("${cfg.backgroundPhoto}")`;
      bg.classList.add("has-photo");
    }

    let timers = [];
    let played = false;

    function playSequence() {
      timers.forEach(clearTimeout);
      timers = [];
      [l1, l2, l3, lne].forEach((el) => el && el.classList.remove("is-shown"));

      if (window.SayaAnimations?.prefersReducedMotion) {
        [l1, l2, l3, lne].forEach((el) => el && el.classList.add("is-shown"));
        return;
      }

      timers.push(setTimeout(() => l1 && l1.classList.add("is-shown"), 180));
      timers.push(setTimeout(() => l2 && l2.classList.add("is-shown"), 1450));
      timers.push(setTimeout(() => l3 && l3.classList.add("is-shown"), 2650));
      timers.push(setTimeout(() => lne && lne.classList.add("is-shown"), 3300));
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !played) {
            played = true;
            playSequence();
          }
        });
      },
      { threshold: 0.16 }
    );
    observer.observe(section);

    if (replayBtn) replayBtn.addEventListener("click", playSequence);
  }

  /* -----------------------------------------------------------------------
   * 4. Reasons I Love You — 3D Flip Cards
   * ----------------------------------------------------------------------- */
  function initReasons({ fx }) {
    const cfg = window.SAYA_CONFIG?.reasons;
    const grid = document.getElementById("reasons-grid");
    const counter = document.getElementById("reasons-counter");
    const toggleAllBtn = document.getElementById("reasons-toggle-all-btn");

    if (!grid || !cfg || !cfg.cards) return;

    const cardEls = [];
    const openedSet = new Set();

    function updateMeta() {
      if (counter) counter.textContent = `${openedSet.size} / ${cfg.cards.length} opened`;
      if (toggleAllBtn) {
        const allOpen = cardEls.every((el) => el.classList.contains("is-flipped"));
        toggleAllBtn.textContent = allOpen ? "Reset cards" : "Reveal all cards";
      }
    }

    grid.innerHTML = "";
    cfg.cards.forEach((card, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reason-card reveal";
      btn.setAttribute("role", "listitem");
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", `Reason ${card.number}: ${card.title}. Click to reveal message.`);
      btn.style.transitionDelay = `${(idx % 3) * 0.08}s`;

      btn.innerHTML = `
        <span class="reason-card-inner">
          <span class="reason-face reason-front">
            <span class="reason-number">${escapeHTML(card.number)}</span>
            <span class="reason-emblem" aria-hidden="true">${reasonEmblemSVG(card.emblem)}</span>
            <span class="reason-title">${escapeHTML(card.title)}</span>
            <span class="reason-tap">Tap to reveal</span>
          </span>
          <span class="reason-face reason-back">
            <span class="reason-back-num">${escapeHTML(card.number)} · ${escapeHTML(card.title)}</span>
            <span class="reason-message">“${escapeHTML(card.message)}”</span>
            <span class="reason-back-mark" aria-hidden="true">♡</span>
          </span>
        </span>
      `;

      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
        const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
        btn.style.setProperty("--mx", `${x.toFixed(1)}%`);
        btn.style.setProperty("--my", `${y.toFixed(1)}%`);
      });

      btn.addEventListener("click", (e) => {
        const flipped = btn.classList.toggle("is-flipped");
        btn.setAttribute("aria-pressed", String(flipped));
        if (flipped) {
          openedSet.add(idx);
          const rect = btn.getBoundingClientRect();
          if (fx) fx.sparkleAt(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2);
        }
        updateMeta();
      });

      cardEls.push(btn);
      grid.appendChild(btn);
    });

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const allOpen = cardEls.every((el) => el.classList.contains("is-flipped"));
        cardEls.forEach((el, idx) => {
          el.classList.toggle("is-flipped", !allOpen);
          el.setAttribute("aria-pressed", String(!allOpen));
          if (!allOpen) openedSet.add(idx);
        });
        if (allOpen) openedSet.clear();
        updateMeta();
      });
    }

    updateMeta();
  }

  /* -----------------------------------------------------------------------
   * 5. Our Story — Editable Vertical Timeline
   * ----------------------------------------------------------------------- */
  function initTimeline() {
    const cfg = window.SAYA_CONFIG?.timeline;
    const list = document.getElementById("timeline-list");
    if (!list || !cfg || !cfg.milestones) return;

    list.innerHTML = "";
    cfg.milestones.forEach((m, idx) => {
      const li = document.createElement("li");
      const isLast = idx === cfg.milestones.length - 1;
      li.className = "timeline-item" + (isLast ? " is-today" : "");
      const paragraphs = String(m.description || "")
        .split(/\n\s*\n/)
        .map((p) => `<p class="tl-desc">${escapeHTML(p).replace(/\n/g, "<br>")}</p>`)
        .join("");

      li.innerHTML = `
        <span class="timeline-node" aria-hidden="true"></span>
        <div class="timeline-card">
          <div class="tl-top">
            <span class="tl-date">${escapeHTML(m.date)}</span>
            ${m.isPlaceholder ? `<span class="tl-placeholder-pill">Placeholder · Edit in config.js</span>` : ""}
          </div>
          <h3 class="tl-title">${escapeHTML(m.title)}</h3>
          ${paragraphs}
        </div>
      `;
      list.appendChild(li);
    });
  }

  /* -----------------------------------------------------------------------
   * 6. The Digital Love Letter (3D Envelope -> Unfold -> Realistic Typing)
   * ----------------------------------------------------------------------- */
  function initLoveLetter({ fx }) {
    const cfg = window.SAYA_CONFIG?.letter;
    const section = document.getElementById("letter");
    const envBtn = document.getElementById("love-envelope-btn");
    const paper = document.getElementById("letter-paper");
    const salutationEl = document.getElementById("letter-salutation");
    const contentEl = document.getElementById("letter-typed-content");
    const cursorEl = document.getElementById("letter-cursor");
    const signBlock = document.getElementById("letter-signoff-block");
    const signOffEl = document.getElementById("letter-signoff");
    const signatureEl = document.getElementById("letter-signature");
    const replayBtn = document.getElementById("letter-replay-btn");
    const showAllBtn = document.getElementById("letter-showall-btn");
    const foldBtn = document.getElementById("letter-fold-btn");

    if (!section || !envBtn || !cfg) return;

    let typeTimer = null;
    let isTyping = false;

    function stopTyping() {
      if (typeTimer) {
        clearTimeout(typeTimer);
        typeTimer = null;
      }
      isTyping = false;
      if (cursorEl) cursorEl.classList.remove("is-typing");
    }

    function renderInstant() {
      stopTyping();
      if (salutationEl) salutationEl.textContent = cfg.salutation;
      if (contentEl) {
        contentEl.innerHTML = "";
        cfg.paragraphs.forEach((p) => {
          const el = document.createElement("p");
          el.textContent = p;
          contentEl.appendChild(el);
        });
      }
      if (signOffEl) signOffEl.textContent = cfg.signOff;
      if (signatureEl) signatureEl.textContent = cfg.signature;
      if (signBlock) signBlock.classList.add("is-shown");
    }

    function startTyping() {
      stopTyping();
      if (window.SayaAnimations?.prefersReducedMotion) {
        renderInstant();
        return;
      }

      isTyping = true;
      if (salutationEl) salutationEl.textContent = "";
      if (contentEl) contentEl.innerHTML = "";
      if (signBlock) signBlock.classList.remove("is-shown");
      if (signOffEl) signOffEl.textContent = cfg.signOff;
      if (signatureEl) signatureEl.textContent = cfg.signature;
      if (cursorEl) cursorEl.classList.add("is-typing");

      // Queue of blocks: salutation first, then each paragraph
      const queue = [{ target: salutationEl, text: cfg.salutation, isSalutation: true }];
      cfg.paragraphs.forEach((text) => queue.push({ target: null, text, isSalutation: false }));

      let qIdx = 0;
      let charIdx = 0;
      let activeEl = null;

      function step() {
        if (!isTyping) return;
        if (qIdx >= queue.length) {
          stopTyping();
          if (signBlock) signBlock.classList.add("is-shown");
          return;
        }

        const item = queue[qIdx];
        if (!activeEl) {
          if (item.isSalutation) {
            activeEl = item.target;
          } else {
            activeEl = document.createElement("p");
            if (contentEl) contentEl.appendChild(activeEl);
          }
        }

        const ch = item.text[charIdx];
        if (activeEl) activeEl.textContent += ch;
        charIdx++;

        if (charIdx >= item.text.length) {
          qIdx++;
          charIdx = 0;
          activeEl = null;
          typeTimer = setTimeout(step, 340);
          return;
        }

        // Variable romantic handwriting cadence
        let delay = 22 + Math.random() * 20;
        if (ch === ",") delay = 140;
        if (ch === "." || ch === "!" || ch === "?") delay = 230;
        typeTimer = setTimeout(step, delay);
      }

      step();
    }

    function openEnvelope() {
      if (section.classList.contains("is-open")) return;
      envBtn.classList.add("is-unsealing");
      envBtn.setAttribute("aria-expanded", "true");
      const rect = envBtn.getBoundingClientRect();
      if (fx) fx.sparkleAt(rect.left + rect.width / 2, rect.top + rect.height / 2);

      setTimeout(() => {
        section.classList.add("is-open");
        if (paper) paper.setAttribute("aria-hidden", "false");
        setTimeout(() => startTyping(), 560);
      }, 680);
    }

    function foldEnvelope() {
      stopTyping();
      section.classList.remove("is-open");
      envBtn.classList.remove("is-unsealing");
      envBtn.setAttribute("aria-expanded", "false");
      if (paper) paper.setAttribute("aria-hidden", "true");
    }

    envBtn.addEventListener("click", openEnvelope);
    if (replayBtn) replayBtn.addEventListener("click", startTyping);
    if (showAllBtn) showAllBtn.addEventListener("click", renderInstant);
    if (foldBtn) foldBtn.addEventListener("click", foldEnvelope);
  }

  /* -----------------------------------------------------------------------
   * 7. Final Surprise — Atmospheric Dawn Sequenced Reveal
   * ----------------------------------------------------------------------- */
  function initFinale({ fx, onReplayAll }) {
    const section = document.getElementById("finale");
    const l1 = document.getElementById("fin-line-1");
    const l2 = document.getElementById("fin-line-2");
    const l3 = document.getElementById("fin-line-3");
    const ded = document.getElementById("fin-dedication");
    const banner = document.getElementById("fin-banner");
    const celebrateBtn = document.getElementById("finale-celebrate-btn");
    const replayBtn = document.getElementById("finale-replay-btn");
    const replayAllBtn = document.getElementById("replay-all-btn");

    if (!section) return;

    let timers = [];
    let played = false;

    function playFinale(withBurst) {
      timers.forEach(clearTimeout);
      timers = [];
      [l1, l2, l3, ded, banner].forEach((el) => el && el.classList.remove("is-shown"));

      if (window.SayaAnimations?.prefersReducedMotion) {
        [l1, l2, l3, ded, banner].forEach((el) => el && el.classList.add("is-shown"));
        return;
      }

      timers.push(setTimeout(() => l1 && l1.classList.add("is-shown"), 200));
      timers.push(setTimeout(() => l2 && l2.classList.add("is-shown"), 1350));
      timers.push(
        setTimeout(() => {
          if (l3) l3.classList.add("is-shown");
          if (withBurst && fx) fx.celebrate("grand");
        }, 2550)
      );
      timers.push(setTimeout(() => ded && ded.classList.add("is-shown"), 3850));
      timers.push(setTimeout(() => banner && banner.classList.add("is-shown"), 5000));
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !played) {
            played = true;
            playFinale(true);
          }
        });
      },
      { threshold: 0.14 }
    );
    observer.observe(section);

    if (celebrateBtn) {
      celebrateBtn.addEventListener("click", () => {
        if (fx) fx.celebrate("grand");
      });
    }
    if (replayBtn) replayBtn.addEventListener("click", () => playFinale(true));
    if (replayAllBtn && typeof onReplayAll === "function") {
      replayAllBtn.addEventListener("click", onReplayAll);
    }
  }

  /* -----------------------------------------------------------------------
   * 8. Navigation, Light/Dark Adaptive Glass Pill, Mobile Drawer & Utilities
   * ----------------------------------------------------------------------- */
  function initNavigation({ onReplayAll, notify }) {
    const header = document.getElementById("site-header");
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    const drawerBackdrop = document.getElementById("mobile-drawer-backdrop");
    const drawerClose = document.getElementById("mobile-drawer-close");
    const drawerReplayBtn = document.getElementById("drawer-replay-btn");
    const backToTop = document.getElementById("back-to-top");
    const langBtn = document.getElementById("lang-toggle-btn");

    const chapters = Array.from(document.querySelectorAll("section[data-chapter]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-links a[data-nav]"));
    const railDots = Array.from(document.querySelectorAll(".rail-dot[data-rail]"));
    const lightChapters = new Set(["memories", "story"]);

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      if (mobileBtn) mobileBtn.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("is-modal-open", open);
    }

    if (mobileBtn) mobileBtn.addEventListener("click", () => setDrawer(true));
    if (drawerClose) drawerClose.addEventListener("click", () => setDrawer(false));
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawer(false));
    if (drawer) {
      drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => setDrawer(false));
      });
    }
    if (drawerReplayBtn) {
      drawerReplayBtn.addEventListener("click", () => {
        setDrawer(false);
        if (typeof onReplayAll === "function") onReplayAll();
      });
    }

    // Active chapter spy
    const chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("data-chapter");
          navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === id));
          railDots.forEach((d) => d.classList.toggle("is-active", d.dataset.rail === id));
          if (header) header.classList.toggle("is-light-nav", lightChapters.has(id));
        });
      },
      { rootMargin: "-38% 0px -54% 0px", threshold: 0 }
    );
    chapters.forEach((ch) => chapterObserver.observe(ch));

    // Back-to-top visibility
    if (backToTop) {
      window.addEventListener(
        "scroll",
        () => {
          backToTop.classList.toggle("is-visible", window.scrollY > 520);
        },
        { passive: true }
      );
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Language mode toggle (English lead vs Nepali-enriched companion subtitles)
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        const next = document.body.getAttribute("data-lang") === "ne" ? "en" : "ne";
        document.body.setAttribute("data-lang", next);
        notify(next === "ne" ? "नेपाली companion lines enabled" : "English lead view enabled");
      });
    }
  }

  window.SayaInteractions = {
    initIntro,
    initCake,
    initSmileChapter,
    initReasons,
    initTimeline,
    initLoveLetter,
    initFinale,
    initNavigation,
  };
})();
