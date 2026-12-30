/**
 * =========================================================================
 *  SAYA — Luxury Digital Photo Album, Zoomable Lightbox & Video Cinema
 *  Features:
 *   - 3 curated view modes: Editorial | Masonry | Scrapbook (Polaroid)
 *   - Orientation filters: All | Portraits | Wide Frames | Square
 *   - Fullscreen Photo Lightbox with Zoom (1x–3x), Wheel Zoom, Double-tap
 *     Zoom, Drag Pan, Next/Prev, Keyboard & Touch Swipe
 *   - Dedicated Video Gallery with poster thumbnails & Cinema Video Modal
 *   - Live browser Add / Replace Photos preview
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

  function escapeAttr(str) {
    return escapeHTML(str).replace(/'/g, "&#39;");
  }

  function placeholderIconSVG(index) {
    const icons = [
      `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M24 38S10 29 10 19.5A7.5 7.5 0 0 1 24 15.2a7.5 7.5 0 0 1 14 4.3C38 29 24 38 24 38Z"/></svg>`,
      `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="9" y="13" width="30" height="24" rx="4"/><circle cx="24" cy="25" r="6"/></svg>`,
    ];
    return icons[index % icons.length];
  }

  function createPlaceholderMarkup(item, index) {
    const num = String(index + 1).padStart(2, "0");
    return `
      <div class="placeholder-art" data-palette="${escapeAttr(item.palette || "blush")}">
        ${placeholderIconSVG(index)}
        <span class="ph-index">Frame ${num}</span>
        <span class="ph-label">${escapeHTML(item.dateLabel || "Your real photo here")}</span>
      </div>
    `;
  }

  function initGallery({ notify, onRevealRefresh, onVideoPlay }) {
    const cfg = window.SAYA_CONFIG;
    const wall = document.getElementById("polaroid-wall");
    const uploadInput = document.getElementById("gallery-upload-input");
    const viewButtons = Array.from(document.querySelectorAll("[data-gallery-view]"));
    const filterButtons = Array.from(document.querySelectorAll("[data-gallery-filter]"));
    const countLabel = document.getElementById("gallery-count-label");

    // Photo Lightbox elements
    const lightbox = document.getElementById("lightbox");
    const lbBackdrop = document.getElementById("lightbox-backdrop");
    const lbClose = document.getElementById("lb-close");
    const lbPrev = document.getElementById("lb-prev");
    const lbNext = document.getElementById("lb-next");
    const lbMedia = document.getElementById("lb-media");
    const lbCounter = document.getElementById("lb-counter");
    const lbCaptionInput = document.getElementById("lb-caption-input");
    const lbNote = document.getElementById("lb-note");
    const lbDate = document.getElementById("lb-date");
    const lbReplaceInput = document.getElementById("lb-replace-input");
    const lbFigure = document.getElementById("lb-figure");
    const lbZoomIn = document.getElementById("lb-zoom-in");
    const lbZoomOut = document.getElementById("lb-zoom-out");
    const lbZoomReset = document.getElementById("lb-zoom-reset");

    if (!wall || !cfg || !cfg.memories) return;

    const items = cfg.memories.items.map((m) => ({ ...m }));
    let currentView = "editorial"; // editorial | masonry | scrapbook
    let currentFilter = "all"; // all | portrait | landscape | square
    let visibleIndices = items.map((_, i) => i);
    let activePos = 0; // index within visibleIndices

    // Zoom & Pan state
    let zoomScale = 1;
    let panX = 0;
    let panY = 0;
    let isPanning = false;
    let panStartX = 0;
    let panStartY = 0;
    let activeImgEl = null;

    function computeVisibleIndices() {
      visibleIndices = [];
      items.forEach((item, idx) => {
        if (currentFilter === "all" || item.orientation === currentFilter) {
          visibleIndices.push(idx);
        }
      });
    }

    function updateFilterCounts() {
      const counts = { all: items.length, portrait: 0, landscape: 0, square: 0 };
      items.forEach((it) => {
        if (it.orientation === "portrait") counts.portrait++;
        else if (it.orientation === "landscape") counts.landscape++;
        else if (it.orientation === "square") counts.square++;
      });
      filterButtons.forEach((btn) => {
        const key = btn.dataset.galleryFilter;
        const badge = btn.querySelector(".filter-count");
        if (badge && key in counts) {
          badge.textContent = String(counts[key]);
        }
      });
    }

    function renderWall() {
      computeVisibleIndices();
      updateFilterCounts();

      wall.dataset.view = currentView;
      wall.className = `album-wall view-${currentView}`;
      if (countLabel) {
        countLabel.textContent = `Showing ${visibleIndices.length} of ${items.length} unique photographs`;
      }

      wall.innerHTML = "";
      visibleIndices.forEach((itemIdx, pos) => {
        const item = items[itemIdx];
        const card = document.createElement("button");
        card.type = "button";
        const orientClass = item.orientation === "landscape" ? "is-landscape" : item.orientation === "square" ? "is-square" : "is-portrait";
        card.className = `polaroid-card album-card ${orientClass} is-in`;
        card.setAttribute("role", "listitem");
        card.setAttribute("aria-label", `Open photo ${pos + 1}: ${item.caption}`);
        card.style.setProperty("--rot", `${item.rotation || 0}deg`);
        card.style.transitionDelay = `${Math.min((pos % 4) * 0.05, 0.2)}s`;

        const naturalRatio =
          item.width && item.height ? ` style="aspect-ratio: ${item.width} / ${item.height};"` : "";

        const mediaHTML = item.src
          ? `<img src="${escapeAttr(item.src)}" alt="${escapeAttr(item.alt || item.caption)}" loading="eager" decoding="async" />`
          : createPlaceholderMarkup(item, itemIdx);

        card.innerHTML = `
          <span class="polaroid-tape" aria-hidden="true"></span>
          <div class="polaroid-frame album-frame"${currentView === "masonry" ? naturalRatio : ""}>
            ${mediaHTML}
            <span class="album-hover-overlay" aria-hidden="true">
              <span class="album-zoom-badge">View &amp; Zoom ↗</span>
            </span>
          </div>
          <div class="polaroid-meta album-meta">
            <p class="polaroid-caption">${escapeHTML(item.caption)}</p>
            <p class="polaroid-date">${escapeHTML(item.dateLabel || "")}</p>
          </div>
        `;

        const img = card.querySelector("img");
        if (img) {
          img.addEventListener("error", () => {
            const frame = card.querySelector(".polaroid-frame");
            if (frame) frame.innerHTML = createPlaceholderMarkup(item, itemIdx);
          });
        }

        card.addEventListener("click", () => openLightboxAtPos(pos));
        wall.appendChild(card);
      });

      if (typeof onRevealRefresh === "function") {
        onRevealRefresh();
      }
    }

    // View mode switching
    viewButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextView = btn.dataset.galleryView;
        if (!nextView || nextView === currentView) return;
        currentView = nextView;
        viewButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderWall();
      });
    });

    // Orientation filter switching
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextFilter = btn.dataset.galleryFilter;
        if (!nextFilter || nextFilter === currentFilter) return;
        currentFilter = nextFilter;
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderWall();
      });
    });

    /* ---------------------------------------------------------------------
     * Zoomable & Pannable Lightbox Controls
     * --------------------------------------------------------------------- */
    function applyZoomTransform() {
      if (lbZoomReset) lbZoomReset.textContent = `${Math.round(zoomScale * 100)}%`;
      if (lbZoomOut) lbZoomOut.disabled = zoomScale <= 1.01;
      if (lbZoomIn) lbZoomIn.disabled = zoomScale >= 2.99;
      if (!activeImgEl) return;
      if (zoomScale <= 1.01) {
        panX = 0;
        panY = 0;
      }
      activeImgEl.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0) scale(${zoomScale.toFixed(2)})`;
      activeImgEl.classList.toggle("is-zoomed", zoomScale > 1.02);
    }

    function setZoom(nextScale) {
      zoomScale = Math.max(1, Math.min(3, nextScale));
      applyZoomTransform();
    }

    function resetZoom() {
      zoomScale = 1;
      panX = 0;
      panY = 0;
      applyZoomTransform();
    }

    function renderLightboxAtPos(pos) {
      if (!visibleIndices.length || !lbMedia) return;
      const itemIdx = visibleIndices[pos];
      const item = items[itemIdx];
      if (!item) return;

      resetZoom();
      lbMedia.innerHTML = "";
      activeImgEl = null;

      if (item.src) {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt || item.caption;
        img.draggable = false;
        img.addEventListener("error", () => {
          lbMedia.innerHTML = createPlaceholderMarkup(item, itemIdx);
          activeImgEl = null;
        });
        img.addEventListener("dblclick", (e) => {
          e.preventDefault();
          if (zoomScale > 1.1) {
            resetZoom();
          } else {
            setZoom(2);
          }
        });
        lbMedia.appendChild(img);
        activeImgEl = img;
      } else {
        lbMedia.innerHTML = createPlaceholderMarkup(item, itemIdx);
      }

      if (lbCounter) lbCounter.textContent = `${pos + 1} / ${visibleIndices.length}`;
      if (lbCaptionInput) lbCaptionInput.value = item.caption || "";
      if (lbNote) lbNote.textContent = item.note || "";
      if (lbDate) lbDate.textContent = item.dateLabel || "";
      applyZoomTransform();
    }

    function openLightboxAtPos(pos) {
      if (!lightbox || !visibleIndices.length) return;
      activePos = (pos + visibleIndices.length) % visibleIndices.length;
      renderLightboxAtPos(activePos);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-modal-open");
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!lightbox) return;
      resetZoom();
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-modal-open");
    }

    function stepLightbox(delta) {
      if (!visibleIndices.length) return;
      activePos = (activePos + delta + visibleIndices.length) % visibleIndices.length;
      renderLightboxAtPos(activePos);
    }

    // Pan when zoomed in
    if (lbMedia) {
      lbMedia.addEventListener("pointerdown", (e) => {
        if (!activeImgEl || zoomScale <= 1.02) return;
        isPanning = true;
        panStartX = e.clientX - panX;
        panStartY = e.clientY - panY;
        lbMedia.setPointerCapture?.(e.pointerId);
      });
      lbMedia.addEventListener("pointermove", (e) => {
        if (!isPanning || !activeImgEl) return;
        const maxOffset = (zoomScale - 1) * 260;
        panX = Math.max(-maxOffset, Math.min(maxOffset, e.clientX - panStartX));
        panY = Math.max(-maxOffset, Math.min(maxOffset, e.clientY - panStartY));
        applyZoomTransform();
      });
      const stopPan = () => {
        isPanning = false;
      };
      lbMedia.addEventListener("pointerup", stopPan);
      lbMedia.addEventListener("pointercancel", stopPan);

      // Mouse wheel zoom
      lbMedia.addEventListener(
        "wheel",
        (e) => {
          if (!lightbox || !lightbox.classList.contains("is-open") || !activeImgEl) return;
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.25 : -0.25;
          setZoom(zoomScale + delta);
        },
        { passive: false }
      );
    }

    if (lbZoomIn) lbZoomIn.addEventListener("click", () => setZoom(zoomScale + 0.5));
    if (lbZoomOut) lbZoomOut.addEventListener("click", () => setZoom(zoomScale - 0.5));
    if (lbZoomReset) lbZoomReset.addEventListener("click", resetZoom);

    // Live photo upload / replace
    function assignFiles(files, replaceItemIndex = null) {
      if (!files || !files.length) return;
      const list = Array.from(files);

      if (replaceItemIndex !== null) {
        const file = list[0];
        const url = URL.createObjectURL(file);
        items[replaceItemIndex].src = url;
        items[replaceItemIndex].note = "Live preview loaded on this device.";
        renderWall();
        if (lightbox && lightbox.classList.contains("is-open")) {
          renderLightboxAtPos(activePos);
        }
        notify("Photo updated for live preview!");
        return;
      }

      list.forEach((file, i) => {
        const url = URL.createObjectURL(file);
        const cleanTitle = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        items.push({
          id: "mem-user-" + Date.now() + "-" + i,
          src: url,
          alt: cleanTitle || "Added memory",
          caption: cleanTitle || `Memory ${items.length + 1}`,
          dateLabel: "Added live",
          note: "Live preview loaded on this device.",
          orientation: "portrait",
          rotation: Number((Math.random() * 4 - 2).toFixed(1)),
          palette: "blush",
        });
      });

      currentFilter = "all";
      filterButtons.forEach((b) => {
        const isAll = b.dataset.galleryFilter === "all";
        b.classList.toggle("is-active", isAll);
        b.setAttribute("aria-pressed", String(isAll));
      });
      renderWall();
      notify(`${list.length} photo${list.length > 1 ? "s" : ""} added to the album!`);
    }

    if (uploadInput) {
      uploadInput.addEventListener("change", (e) => {
        assignFiles(e.target.files, null);
        uploadInput.value = "";
      });
    }

    if (lbReplaceInput) {
      lbReplaceInput.addEventListener("change", (e) => {
        const itemIdx = visibleIndices[activePos];
        assignFiles(e.target.files, itemIdx);
        lbReplaceInput.value = "";
      });
    }

    if (lbCaptionInput) {
      lbCaptionInput.addEventListener("input", () => {
        const itemIdx = visibleIndices[activePos];
        items[itemIdx].caption = lbCaptionInput.value;
        const cards = wall.querySelectorAll(".polaroid-caption");
        if (cards[activePos]) cards[activePos].textContent = lbCaptionInput.value;
      });
    }

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbBackdrop) lbBackdrop.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));

    // Keyboard support for Photo Lightbox
    document.addEventListener("keydown", (e) => {
      if (!lightbox || !lightbox.classList.contains("is-open")) return;
      if (e.target === lbCaptionInput && e.key !== "Escape") return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "+" || e.key === "=") setZoom(zoomScale + 0.5);
      if (e.key === "-") setZoom(zoomScale - 0.5);
      if (e.key === "0") resetZoom();
    });

    // Mobile swipe navigation (only when NOT zoomed in)
    if (lbFigure) {
      let startX = 0;
      let startY = 0;
      lbFigure.addEventListener(
        "touchstart",
        (e) => {
          if (!e.touches.length || zoomScale > 1.05) return;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        },
        { passive: true }
      );
      lbFigure.addEventListener(
        "touchend",
        (e) => {
          if (!e.changedTouches.length || zoomScale > 1.05) return;
          const dx = e.changedTouches[0].clientX - startX;
          const dy = e.changedTouches[0].clientY - startY;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            stepLightbox(dx < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    renderWall();

    /* ---------------------------------------------------------------------
     * Dedicated Video Gallery & Fullscreen Cinema Modal
     * --------------------------------------------------------------------- */
    initVideoGallery({ cfg, onVideoPlay, onRevealRefresh });
  }

  function initVideoGallery({ cfg, onVideoPlay, onRevealRefresh }) {
    const grid = document.getElementById("video-gallery-grid");
    const modal = document.getElementById("video-modal");
    const backdrop = document.getElementById("vm-backdrop");
    const closeBtn = document.getElementById("vm-close");
    const prevBtn = document.getElementById("vm-prev");
    const nextBtn = document.getElementById("vm-next");
    const player = document.getElementById("vm-player");
    const titleEl = document.getElementById("vm-title");
    const captionEl = document.getElementById("vm-caption");
    const counterEl = document.getElementById("vm-counter");
    const durationEl = document.getElementById("vm-duration");
    const loopBtn = document.getElementById("vm-loop-btn");

    if (!grid || !cfg.videos || !cfg.videos.items) return;

    const videos = cfg.videos.items;
    let activeVideoIdx = 0;

    grid.innerHTML = "";
    videos.forEach((vid, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "video-card is-in";
      card.setAttribute("role", "listitem");
      card.setAttribute("aria-label", `Play video: ${vid.title} (${vid.duration})`);
      card.style.transitionDelay = `${(idx % 3) * 0.06}s`;

      card.innerHTML = `
        <div class="video-thumb">
          <img src="${escapeAttr(vid.poster)}" alt="${escapeAttr(vid.title)}" loading="eager" decoding="async" />
          <span class="video-scrim" aria-hidden="true"></span>
          <span class="video-play-orb" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </span>
          <span class="video-duration">${escapeHTML(vid.duration)}</span>
          ${vid.loop ? `<span class="video-loop-pill">Loop</span>` : ""}
        </div>
        <div class="video-meta">
          <p class="video-title">${escapeHTML(vid.title)}</p>
          <p class="video-sub">${escapeHTML(vid.resolution)} · ${escapeHTML(vid.duration)}</p>
        </div>
      `;

      card.addEventListener("click", () => openVideoModal(idx));
      grid.appendChild(card);
    });

    if (typeof onRevealRefresh === "function") {
      onRevealRefresh();
    }

    function loadVideo(idx) {
      if (!player || !videos[idx]) return;
      const vid = videos[idx];
      activeVideoIdx = idx;

      if (typeof onVideoPlay === "function") onVideoPlay();

      player.pause();
      player.src = vid.src;
      player.poster = vid.poster || "";
      player.loop = Boolean(vid.loop);
      player.load();
      player.play().catch(() => {
        // User can tap native play control if browser requires another gesture
      });

      if (titleEl) titleEl.textContent = vid.title;
      if (captionEl) captionEl.textContent = vid.caption || "";
      if (counterEl) counterEl.textContent = `${idx + 1} / ${videos.length}`;
      if (durationEl) durationEl.textContent = `${vid.resolution} · ${vid.duration}`;
      if (loopBtn) {
        loopBtn.classList.toggle("is-active", Boolean(vid.loop));
        loopBtn.setAttribute("aria-pressed", String(Boolean(vid.loop)));
        loopBtn.textContent = vid.loop ? "Loop: On" : "Loop: Off";
      }
    }

    function openVideoModal(idx) {
      if (!modal) return;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-modal-open");
      loadVideo(idx);
      if (closeBtn) closeBtn.focus();
    }

    function closeVideoModal() {
      if (!modal) return;
      if (player) {
        player.pause();
        player.removeAttribute("src");
        player.load();
      }
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-modal-open");
    }

    function stepVideo(delta) {
      const next = (activeVideoIdx + delta + videos.length) % videos.length;
      loadVideo(next);
    }

    if (closeBtn) closeBtn.addEventListener("click", closeVideoModal);
    if (backdrop) backdrop.addEventListener("click", closeVideoModal);
    if (prevBtn) prevBtn.addEventListener("click", () => stepVideo(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepVideo(1));
    if (loopBtn && player) {
      loopBtn.addEventListener("click", () => {
        player.loop = !player.loop;
        loopBtn.classList.toggle("is-active", player.loop);
        loopBtn.setAttribute("aria-pressed", String(player.loop));
        loopBtn.textContent = player.loop ? "Loop: On" : "Loop: Off";
      });
    }

    if (player) {
      player.addEventListener("play", () => {
        if (typeof onVideoPlay === "function") onVideoPlay();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!modal || !modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeVideoModal();
      if (e.key === "ArrowLeft") stepVideo(-1);
      if (e.key === "ArrowRight") stepVideo(1);
    });
  }

  window.SayaGallery = { initGallery };
})();
