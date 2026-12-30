/**
 * =========================================================================
 *  SAYA — Romantic Music Player
 *  Features:
 *   - Built-in ethereal Web Audio API "Starlight Music Box" (no downloads)
 *   - Plays legally obtained local MP3/M4A/WAV files placed in /assets/music/
 *   - Live browser audio upload ("+ Add Song")
 *   - Spinning vinyl disc, seek bar, volume, mute, floating musical notes
 *   - Strict NO autoplay before user interaction
 * =========================================================================
 */

(function () {
  "use strict";

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function initMusic({ notify }) {
    const cfg = window.SAYA_CONFIG;
    const widget = document.getElementById("music-widget");
    const togglePill = document.getElementById("music-toggle-pill");
    const headerMusicBtn = document.getElementById("header-music-btn");
    const introSoundBtn = document.getElementById("intro-sound-btn");
    const introSoundLabel = document.getElementById("intro-sound-label");
    const mpClose = document.getElementById("mp-close-btn");
    const mpPlay = document.getElementById("mp-play-btn");
    const mpPrev = document.getElementById("mp-prev-btn");
    const mpNext = document.getElementById("mp-next-btn");
    const mpSeek = document.getElementById("mp-seek");
    const mpVolume = document.getElementById("mp-volume");
    const mpMute = document.getElementById("mp-mute-btn");
    const mpTimeCur = document.getElementById("mp-time-cur");
    const mpTimeDur = document.getElementById("mp-time-dur");
    const mpTitle = document.getElementById("mp-track-title");
    const mpArtist = document.getElementById("mp-track-artist");
    const mpStatus = document.getElementById("mp-status-note");
    const mpList = document.getElementById("mp-tracklist");
    const mpUpload = document.getElementById("mp-upload-input");
    const pillTitle = document.getElementById("pill-title");
    const notesLayer = document.getElementById("music-notes-layer");
    const ytWrap = document.getElementById("mp-youtube-wrap");

    if (!widget || !cfg || !cfg.music) return null;

    const tracks = cfg.music.tracks.map((t) => ({ ...t }));
    let currentIndex = 0;
    let isPlaying = false;
    let volume = 0.65;
    let muted = false;
    let noteTimer = null;

    // Official YouTube IFrame Player API state
    let ytPlayer = null;
    let ytReady = false;
    let ytLoading = false;
    let ytPendingPlay = false;
    let ytProgressTimer = null;

    function loadYouTubeAPI(callback) {
      if (window.YT && window.YT.Player) {
        callback();
        return;
      }
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prev === "function") prev();
        callback();
      };
      if (!ytLoading) {
        ytLoading = true;
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.onerror = () => {
          ytLoading = false;
          if (mpStatus) {
            mpStatus.textContent = "Couldn't reach YouTube — switch to Starlight Music Box anytime.";
          }
          notify("Couldn't load YouTube right now — try Starlight Music Box.");
        };
        document.head.appendChild(tag);
      }
    }

    function stopYTProgress() {
      if (ytProgressTimer) {
        clearInterval(ytProgressTimer);
        ytProgressTimer = null;
      }
    }

    function startYTProgress() {
      stopYTProgress();
      ytProgressTimer = setInterval(() => {
        if (!ytPlayer || !ytReady || tracks[currentIndex]?.type !== "youtube") return;
        const cur = ytPlayer.getCurrentTime ? ytPlayer.getCurrentTime() : 0;
        const dur = ytPlayer.getDuration ? ytPlayer.getDuration() : 0;
        if (mpTimeCur) mpTimeCur.textContent = formatTime(cur);
        if (mpTimeDur) mpTimeDur.textContent = dur > 0 ? formatTime(dur) : "—";
        if (mpSeek && dur > 0) {
          mpSeek.disabled = false;
          mpSeek.value = String((cur / dur) * 100);
        }
      }, 500);
    }

    function ensureYTPlayer(videoId) {
      loadYouTubeAPI(() => {
        if (ytPlayer && ytReady) {
          if (ytPendingPlay) {
            ytPendingPlay = false;
            ytPlayer.setVolume(muted ? 0 : Math.round(volume * 100));
            ytPlayer.playVideo();
          }
          return;
        }
        if (ytPlayer) return;
        ytPlayer = new window.YT.Player("mp-youtube-host", {
          height: "180",
          width: "320",
          videoId,
          playerVars: {
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (e) => {
              ytReady = true;
              e.target.setVolume(muted ? 0 : Math.round(volume * 100));
              const data = e.target.getVideoData ? e.target.getVideoData() : null;
              if (data && data.title) {
                const ytTrack = tracks.find((tr) => tr.type === "youtube");
                if (ytTrack) ytTrack.title = data.title;
                if (mpTitle && tracks[currentIndex]?.type === "youtube") {
                  mpTitle.textContent = data.title;
                }
              }
              if (ytPendingPlay) {
                ytPendingPlay = false;
                e.target.playVideo();
              }
              updateUI();
            },
            onStateChange: (e) => {
              const YT = window.YT;
              if (!YT) return;
              if (tracks[currentIndex]?.type !== "youtube") return;
              if (e.data === YT.PlayerState.PLAYING) {
                isPlaying = true;
                startNotes();
                startYTProgress();
                updateUI();
              } else if (e.data === YT.PlayerState.PAUSED) {
                isPlaying = false;
                stopNotes();
                stopYTProgress();
                updateUI();
              } else if (e.data === YT.PlayerState.ENDED) {
                e.target.seekTo(0);
                e.target.playVideo();
              }
            },
            onError: () => {
              isPlaying = false;
              stopNotes();
              stopYTProgress();
              if (mpStatus) {
                mpStatus.textContent =
                  "This YouTube track couldn't embed — switch to Starlight Music Box or upload an MP3.";
              }
              notify("YouTube blocked embedding — try Starlight Music Box or '+ Add Song'.");
              updateUI();
            },
          },
        });
      });
    }

    // HTML5 Audio element for local/uploaded songs
    const audioEl = new Audio();
    audioEl.preload = "metadata";
    audioEl.volume = volume;

    // Built-in Web Audio API Ambient Music Box
    let audioCtx = null;
    let masterGain = null;
    let ambientTimer = null;
    let ambientStep = 0;
    let ambientSeconds = 0;
    let ambientClock = null;

    // Dreamy romantic progression (Fmaj7 -> Dm9 -> Bbmaj7 -> C6)
    const chords = [
      [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
      [146.83, 220.0, 261.63, 329.63, 440.0], // Dm9
      [233.08, 293.66, 349.23, 440.0, 523.25], // Bbmaj9
      [130.81, 196.0, 261.63, 329.63, 440.0], // C6
    ];
    const melody = [
      523.25, 659.25, 587.33, 440.0,
      523.25, 698.46, 659.25, 587.33,
      523.25, 440.0, 587.33, 659.25,
      783.99, 659.25, 523.25, 440.0,
    ];

    function ensureAudioCtx() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = muted ? 0 : volume * 0.42;
        masterGain.connect(audioCtx.destination);
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function playBell(freq, dur, gainPeak, delayOffset = 0, type = "sine") {
      const ctx = ensureAudioCtx();
      if (!ctx || !masterGain) return;
      const now = ctx.currentTime + delayOffset;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(gainPeak, now + 0.045);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      osc.stop(now + dur + 0.08);
    }

    function startAmbient() {
      stopAmbient();
      ensureAudioCtx();
      ambientSeconds = 0;

      const tickChord = () => {
        const chord = chords[ambientStep % chords.length];
        chord.forEach((f, idx) => {
          playBell(f, 3.8, idx === 0 ? 0.1 : 0.055, idx * 0.18, idx === 0 ? "triangle" : "sine");
        });
        // Delicate celesta sparkle melody
        const mStart = (ambientStep % 4) * 4;
        for (let k = 0; k < 4; k++) {
          const mf = melody[(mStart + k) % melody.length];
          playBell(mf, 2.2, 0.065, k * 0.85, "sine");
        }
        ambientStep++;
      };

      tickChord();
      ambientTimer = setInterval(tickChord, 3500);
      ambientClock = setInterval(() => {
        ambientSeconds++;
        if (mpTimeCur) mpTimeCur.textContent = formatTime(ambientSeconds);
      }, 1000);
    }

    function stopAmbient() {
      if (ambientTimer) {
        clearInterval(ambientTimer);
        ambientTimer = null;
      }
      if (ambientClock) {
        clearInterval(ambientClock);
        ambientClock = null;
      }
    }

    function startNotes() {
      stopNotes();
      if (!notesLayer || window.SayaAnimations?.prefersReducedMotion) return;
      const glyphs = ["♪", "♫", "♡", "✦"];
      noteTimer = setInterval(() => {
        if (!isPlaying) return;
        const n = document.createElement("span");
        n.className = "floating-note";
        n.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        n.style.left = Math.random() * 54 + "px";
        n.style.setProperty("--nx", Math.round((Math.random() - 0.35) * 46) + "px");
        notesLayer.appendChild(n);
        setTimeout(() => n.remove(), 2500);
      }, 950);
    }

    function stopNotes() {
      if (noteTimer) {
        clearInterval(noteTimer);
        noteTimer = null;
      }
    }

    function syncIntroSoundBtn() {
      if (!introSoundBtn) return;
      introSoundBtn.classList.toggle("is-on", isPlaying);
      introSoundBtn.setAttribute("aria-pressed", String(isPlaying));
      if (introSoundLabel) {
        introSoundLabel.textContent = isPlaying ? "Soft Sound: On" : "Soft Sound: Off";
      }
    }

    function updateUI() {
      const track = tracks[currentIndex];
      widget.classList.toggle("is-playing", isPlaying);
      if (mpTitle) mpTitle.textContent = track.title;
      if (mpArtist) mpArtist.textContent = track.artist;
      if (pillTitle) pillTitle.textContent = isPlaying ? track.title : "Music";
      if (mpPlay) {
        mpPlay.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
      }
      if (ytWrap) {
        ytWrap.classList.toggle("is-hidden", track.type !== "youtube");
      }
      if (mpStatus) {
        if (isPlaying) {
          mpStatus.textContent =
            track.type === "ambient"
              ? "Playing gentle starlight music box."
              : track.type === "youtube"
              ? "Playing via official YouTube embed."
              : "Playing now.";
        } else {
          mpStatus.textContent = track.note || "Paused — tap play anytime.";
        }
      }
      if (mpTimeDur && track.type !== "youtube") {
        mpTimeDur.textContent =
          track.type === "ambient" ? "∞" : formatTime(audioEl.duration || 0);
      }
      if (mpSeek && track.type !== "youtube") {
        mpSeek.disabled = track.type === "ambient";
        if (track.type === "ambient") mpSeek.value = 0;
      }

      if (mpList) {
        mpList.innerHTML = "";
        tracks.forEach((t, i) => {
          const li = document.createElement("li");
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "mp-track-item" + (i === currentIndex ? " is-active" : "");
          const badgeLabel =
            t.type === "youtube"
              ? "YouTube"
              : t.type === "ambient"
              ? "Built-in"
              : t.uploaded
              ? "Loaded"
              : "Slot";
          btn.innerHTML = `
            <span>${t.title}</span>
            <span class="mp-track-badge">${badgeLabel}</span>
          `;
          btn.addEventListener("click", () => {
            selectTrack(i, true);
          });
          li.appendChild(btn);
          mpList.appendChild(li);
        });
      }

      syncIntroSoundBtn();
    }

    function pauseAll() {
      stopAmbient();
      stopYTProgress();
      ytPendingPlay = false;
      audioEl.pause();
      if (ytPlayer && ytReady && ytPlayer.pauseVideo) {
        try {
          ytPlayer.pauseVideo();
        } catch (_) {}
      }
      isPlaying = false;
      stopNotes();
      updateUI();
    }

    function playCurrent() {
      const track = tracks[currentIndex];
      if (!track) return;

      if (track.type === "youtube") {
        stopAmbient();
        audioEl.pause();
        ytPendingPlay = true;
        if (ytWrap) ytWrap.classList.remove("is-hidden");
        if (mpStatus) mpStatus.textContent = "Loading official YouTube player...";
        ensureYTPlayer(track.youtubeId);
        if (ytPlayer && ytReady) {
          ytPendingPlay = false;
          ytPlayer.setVolume(muted ? 0 : Math.round(volume * 100));
          ytPlayer.playVideo();
          isPlaying = true;
          startNotes();
          startYTProgress();
        }
        updateUI();
        return;
      }

      if (ytPlayer && ytReady && ytPlayer.pauseVideo) {
        try {
          ytPlayer.pauseVideo();
        } catch (_) {}
      }
      stopYTProgress();

      if (track.type === "ambient") {
        audioEl.pause();
        startAmbient();
        isPlaying = true;
        startNotes();
        updateUI();
        return;
      }

      stopAmbient();
      if (!track.src) {
        if (mpStatus) mpStatus.textContent = "Add an MP3 file or select Starlight Music Box.";
        notify("No audio file loaded yet — add a song or enjoy Starlight Music Box.");
        return;
      }

      if (audioEl.src !== new URL(track.src, window.location.href).href) {
        audioEl.src = track.src;
      }
      audioEl.volume = muted ? 0 : volume;
      audioEl
        .play()
        .then(() => {
          isPlaying = true;
          startNotes();
          updateUI();
        })
        .catch(() => {
          isPlaying = false;
          if (mpPlay) {
        mpPlay.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
      }
      if (mpStatus) {
            mpStatus.textContent =
              "File not found yet. Add it to assets/music/ or click '+ Add Song' below.";
          }
          notify("Audio slot is empty — click '+ Add Song' or play Starlight Music Box.");
          updateUI();
        });
    }

    function selectTrack(index, autoPlay) {
      currentIndex = (index + tracks.length) % tracks.length;
      if (autoPlay) {
        playCurrent();
      } else {
        updateUI();
      }
    }

    function togglePlay() {
      if (isPlaying) {
        pauseAll();
      } else {
        playCurrent();
      }
    }

    function setExpanded(open) {
      widget.classList.toggle("is-expanded", open);
      if (togglePill) togglePill.setAttribute("aria-expanded", String(open));
      const panel = document.getElementById("music-panel");
      if (panel) panel.setAttribute("aria-hidden", String(!open));
    }

    // Wire UI
    if (togglePill) {
      togglePill.addEventListener("click", () => {
        setExpanded(!widget.classList.contains("is-expanded"));
      });
    }
    if (headerMusicBtn) {
      headerMusicBtn.addEventListener("click", () => {
        setExpanded(!widget.classList.contains("is-expanded"));
      });
    }
    if (mpClose) mpClose.addEventListener("click", () => setExpanded(false));
    if (mpPlay) mpPlay.addEventListener("click", togglePlay);
    if (mpPrev) mpPrev.addEventListener("click", () => selectTrack(currentIndex - 1, isPlaying));
    if (mpNext) mpNext.addEventListener("click", () => selectTrack(currentIndex + 1, isPlaying));

    if (introSoundBtn) {
      introSoundBtn.addEventListener("click", () => {
        if (!isPlaying) {
          currentIndex = 0; // Start built-in soft ambient sound
          playCurrent();
        } else {
          pauseAll();
        }
      });
    }

    if (mpVolume) {
      mpVolume.addEventListener("input", () => {
        volume = parseFloat(mpVolume.value);
        muted = volume === 0;
        audioEl.volume = muted ? 0 : volume;
        if (masterGain) masterGain.gain.value = muted ? 0 : volume * 0.42;
        if (ytPlayer && ytReady && ytPlayer.setVolume) {
          ytPlayer.setVolume(muted ? 0 : Math.round(volume * 100));
        }
      });
    }

    if (mpMute) {
      mpMute.addEventListener("click", () => {
        muted = !muted;
        audioEl.volume = muted ? 0 : volume;
        if (masterGain) masterGain.gain.value = muted ? 0 : volume * 0.42;
        if (ytPlayer && ytReady && ytPlayer.setVolume) {
          ytPlayer.setVolume(muted ? 0 : Math.round(volume * 100));
        }
        if (mpVolume && !muted && volume === 0) {
          volume = 0.5;
          mpVolume.value = "0.5";
        }
      });
    }

    if (mpSeek) {
      mpSeek.addEventListener("input", () => {
        const tr = tracks[currentIndex];
        if (tr.type === "youtube" && ytPlayer && ytReady && ytPlayer.getDuration) {
          const dur = ytPlayer.getDuration();
          if (dur > 0) ytPlayer.seekTo((parseFloat(mpSeek.value) / 100) * dur, true);
          return;
        }
        if (tr.type !== "ambient" && Number.isFinite(audioEl.duration)) {
          audioEl.currentTime = (parseFloat(mpSeek.value) / 100) * audioEl.duration;
        }
      });
    }

    audioEl.addEventListener("timeupdate", () => {
      if (tracks[currentIndex].type === "ambient") return;
      if (mpTimeCur) mpTimeCur.textContent = formatTime(audioEl.currentTime);
      if (mpSeek && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        mpSeek.value = String((audioEl.currentTime / audioEl.duration) * 100);
      }
    });

    audioEl.addEventListener("loadedmetadata", () => {
      if (mpTimeDur) mpTimeDur.textContent = formatTime(audioEl.duration);
    });

    audioEl.addEventListener("ended", () => {
      selectTrack(currentIndex + 1, true);
    });

    if (mpUpload) {
      mpUpload.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        const title = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        tracks.push({
          id: "track-user-" + Date.now(),
          title: title || "Custom Song",
          artist: "Added from device",
          type: "audio",
          src: url,
          uploaded: true,
          note: "Playing local audio file from your device.",
        });
        selectTrack(tracks.length - 1, true);
        notify(`Loaded "${title}" — playing now.`);
        mpUpload.value = "";
      });
    }

    // Attempt automatic playback on site open.
    // If the browser's autoplay policy blocks unmuted audio before user gesture,
    // immediately start on the very first tap/click/key anywhere on the page.
    let userHasUnlocked = false;
    function unlockAndPlay() {
      if (userHasUnlocked) return;
      userHasUnlocked = true;
      window.removeEventListener("pointerdown", unlockAndPlay, true);
      window.removeEventListener("touchstart", unlockAndPlay, true);
      window.removeEventListener("keydown", unlockAndPlay, true);
      if (!isPlaying) {
        currentIndex = 0;
        playCurrent();
      }
    }

    // Try auto-starting immediately on load
    setTimeout(() => {
      if (!isPlaying) {
        currentIndex = 0;
        playCurrent();
      }
    }, 350);

    // Fallback unlock on first interaction anywhere
    window.addEventListener("pointerdown", unlockAndPlay, { capture: true, passive: true });
    window.addEventListener("touchstart", unlockAndPlay, { capture: true, passive: true });
    window.addEventListener("keydown", unlockAndPlay, { capture: true });

    updateUI();

    return {
      togglePlay,
      pause: pauseAll,
      isPlaying: () => isPlaying,
      playAmbientIfIdle: () => { if (!isPlaying) { currentIndex = 0; playCurrent(); } },
    };
  }

  window.SayaMusic = { initMusic };
})();
