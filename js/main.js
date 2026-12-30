/**
 * =========================================================================
 *  SAYA — Main Bootstrapper & Central Config Binding
 * =========================================================================
 */

(function () {
  "use strict";

  let toastTimer = null;
  function notify(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-shown");
    el.setAttribute("aria-hidden", "false");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-shown");
      el.setAttribute("aria-hidden", "true");
    }, 3400);
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string") el.textContent = value;
  }

  /* Bind all copy from central js/config.js */
  function hydrateFromConfig(cfg) {
    if (!cfg) return;
    document.title = cfg.identity.siteTitle || document.title;
    document.body.setAttribute("data-lang", cfg.identity.defaultLanguage || "en");

    // Intro
    setText("preloader-text", cfg.intro.loaderText);
    setText("scene1-line1", cfg.intro.scene1Line1);
    setText("scene1-line1-ne", cfg.intro.scene1Line1Ne);
    setText("scene1-line2", cfg.intro.scene1Line2);
    setText("scene1-line2-ne", cfg.intro.scene1Line2Ne);
    setText("scene2-caption", cfg.intro.scene2Line);
    setText("scene2-caption-ne", cfg.intro.scene2LineNe);
    setText("enter-universe-label", cfg.intro.enterButton);

    // Hero
    setText("hero-eyebrow", cfg.hero.eyebrow);
    setText("hero-heading", cfg.hero.heading);
    setText("hero-subheading", cfg.hero.subheading);
    setText("hero-nepali", cfg.hero.nepaliMessage);
    setText("hero-cta-primary", cfg.hero.primaryCta);
    setText("hero-cta-secondary", cfg.hero.secondaryCta);

    // Cake
    setText("cake-label", cfg.cake.chapterLabel);
    setText("cake-heading", cfg.cake.heading);
    setText("cake-prompt", cfg.cake.prompt);
    setText("cake-hint", cfg.cake.hint);
    setText("wish-title", cfg.cake.wishedMessage);
    setText("wish-sub", cfg.cake.wishedSubtext);
    setText("cake-blow-label", cfg.cake.blowButton);
    setText("cake-relight-label", cfg.cake.relightButton);
    setText("cake-nepali", cfg.cake.nepaliSubtitle);

    // Memories
    setText("memories-label", cfg.memories.chapterLabel);
    setText("memories-heading", cfg.memories.heading);
    setText("memories-subheading", cfg.memories.subheading);
    setText("memories-nepali", cfg.memories.nepaliSubtitle);

    // Videos
    if (cfg.videos) {
      setText("videos-label", cfg.videos.chapterLabel);
      setText("videos-heading", cfg.videos.heading);
      setText("videos-subheading", cfg.videos.subheading);
      setText("videos-nepali", cfg.videos.nepaliSubtitle);
    }

    // Smile
    setText("smile-label", cfg.smile.chapterLabel);
    setText("smile-line-1", cfg.smile.line1);
    setText("smile-line-2", cfg.smile.line2);
    setText("smile-line-3", cfg.smile.line3);
    setText("smile-line-ne", cfg.smile.nepaliLine);
    setText("smile-replay-label", cfg.smile.replayButton);

    // Reasons
    setText("reasons-label", cfg.reasons.chapterLabel);
    setText("reasons-heading", cfg.reasons.heading);
    setText("reasons-subheading", cfg.reasons.subheading);
    setText("reasons-nepali", cfg.reasons.nepaliSubtitle);

    // Story / Timeline
    setText("story-label", cfg.timeline.chapterLabel);
    setText("story-heading", cfg.timeline.heading);
    setText("story-nepali", cfg.timeline.nepaliSubtitle);

    // Letter
    setText("letter-label", cfg.letter.chapterLabel);
    setText("letter-heading", cfg.letter.heading);
    setText("letter-subheading", cfg.letter.subheading);
    setText("letter-nepali", cfg.letter.nepaliSubtitle);
    setText("letter-envelope-hint", cfg.letter.envelopeHint);
    setText("le-to", cfg.letter.envelopeFrontTo);
    setText("le-from", cfg.letter.envelopeFrontFrom);
    setText("letter-date-line", cfg.letter.dateLine);
    setText("letter-replay-label", cfg.letter.replayButton);
    setText("letter-showall-btn", cfg.letter.showAllButton);
    setText("letter-fold-btn", cfg.letter.foldButton);

    // Finale
    setText("finale-label", cfg.finale.chapterLabel);
    setText("fin-line-1", cfg.finale.leadLine);
    setText("fin-line-2", cfg.finale.wishSetup);
    setText("fin-line-3", cfg.finale.wishReveal);
    setText("fin-grat-1", cfg.finale.gratitude1);
    setText("fin-grat-2", cfg.finale.gratitude2);
    setText("fin-grat-3", cfg.finale.gratitude3);
    setText("fin-sign", cfg.finale.signOff);
    setText("fin-nepali", cfg.finale.nepaliFinale);
    setText("fin-banner", cfg.finale.closingBanner);
    setText("finale-celebrate-label", cfg.finale.celebrateButton);
    setText("finale-replay-btn", cfg.finale.replayFinaleButton);
    setText("replay-all-btn", cfg.finale.replayAllButton);
  }

  /* Dynamic poetic birthday status / gentle countdown (31 December 2026) */
  function startMomentClock(cfg) {
    const el = document.getElementById("birthday-moment-text");
    if (!el || !cfg?.identity?.birthdayDateISO) return;

    const targetMs = new Date(cfg.identity.birthdayDateISO).getTime();
    const endOfBirthdayMs = targetMs + 24 * 60 * 60 * 1000;

    function update() {
      const now = Date.now();
      if (Number.isNaN(targetMs)) {
        el.textContent = cfg.identity.birthdayDisplay;
        return;
      }
      if (now < targetMs) {
        const diff = targetMs - now;
        const days = Math.floor(diff / 86400000);
        const hrs = Math.floor((diff % 86400000) / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        const secs = Math.floor((diff % 60000) / 1000);
        const hh = String(hrs).padStart(2, "0");
        const mm = String(mins).padStart(2, "0");
        const ss = String(secs).padStart(2, "0");
        el.textContent =
          days > 0
            ? `${days}d ${hh}h ${mm}m until your day`
            : `Your birthday begins in ${hh}:${mm}:${ss}`;
      } else if (now < endOfBirthdayMs) {
        el.textContent = `Today is your day · ${cfg.identity.birthdayDisplay}`;
      } else {
        el.textContent = `Celebrating Saya · ${cfg.identity.birthdayDisplay}`;
      }
    }

    update();
    setInterval(update, 1000);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const cfg = window.SAYA_CONFIG;
    hydrateFromConfig(cfg);
    startMomentClock(cfg);

    // 1. Visual systems
    window.SayaAnimations.initStarfield();
    window.SayaAnimations.initCelebrationBackground();
    window.SayaAnimations.initPetals();
    window.SayaAnimations.init3DHeart();
    const fx = window.SayaAnimations.createFXEngine();

    // 2. Dynamic content modules (populate before scroll reveal observation)
    window.SayaInteractions.initReasons({ fx });
    window.SayaInteractions.initTimeline();
    const scrollApi = window.SayaAnimations.initScrollReveals();

    // 3. Music player (strictly user-initiated, never autoplays)
    const musicApi = window.SayaMusic.initMusic({ notify });

    window.SayaGallery.initGallery({
      notify,
      onRevealRefresh: () => scrollApi.observeAll(),
      onVideoPlay: () => {
        if (musicApi && musicApi.isPlaying()) {
          musicApi.pause();
        }
      },
    });

    // 4. Story chapters & cinematic intro
    const intro = window.SayaInteractions.initIntro({
      fx,
      onEnterComplete: () => {
        scrollApi.observeAll();
        scrollApi.updateSpine();
      },
    });

    window.SayaInteractions.initCake({ fx, notify });
    window.SayaInteractions.initSmileChapter();
    window.SayaInteractions.initLoveLetter({ fx });
    window.SayaInteractions.initFinale({
      fx,
      onReplayAll: () => intro.replayExperience(),
    });
    window.SayaInteractions.initNavigation({
      onReplayAll: () => intro.replayExperience(),
      notify,
    });

    // Re-observe newly created nodes
    scrollApi.observeAll();
  });
})();
