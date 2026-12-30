/**
 * =========================================================================
 *  SAYA — Visual Atmosphere, Real-Time 3D Heart, Petals & Fireworks Engine
 * =========================================================================
 */

(function () {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmallScreen = () => window.innerWidth < 680;

  /* -----------------------------------------------------------------------
   * 1. Ambient Starfield & Stardust Canvas
   * ----------------------------------------------------------------------- */
  function initStarfield() {
    const canvas = document.getElementById("bg-stars-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let pointerX = 0;
    let pointerY = 0;
    let scrollY = 0;

    const palette = [
      "rgba(255, 250, 253, ",
      "rgba(248, 204, 224, ",
      "rgba(212, 194, 240, ",
      "rgba(245, 228, 196, ",
    ];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = isSmallScreen() ? 55 : 110;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 1.9,
        alpha: 0.25 + Math.random() * 0.65,
        speed: 0.4 + Math.random() * 1.3,
        phase: Math.random() * Math.PI * 2,
        depth: 0.15 + Math.random() * 0.6,
        color: palette[Math.floor(Math.random() * palette.length)],
        cross: Math.random() > 0.86,
      }));
    }

    function render(time) {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReducedMotion
          ? 0.8
          : 0.52 + 0.48 * Math.sin(t * s.speed + s.phase);
        const opacity = s.alpha * twinkle;

        let sx = s.x + pointerX * 14 * s.depth;
        let sy = (s.y - scrollY * 0.08 * s.depth + height * 4) % height;
        sy += pointerY * 10 * s.depth;

        ctx.fillStyle = s.color + opacity.toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.cross && opacity > 0.52) {
          ctx.strokeStyle = s.color + (opacity * 0.55).toFixed(3) + ")";
          ctx.lineWidth = 0.7;
          const arm = s.r * 3.4;
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(render);
      }
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener(
      "scroll",
      () => {
        scrollY = window.scrollY || 0;
      },
      { passive: true }
    );
    window.addEventListener(
      "pointermove",
      (e) => {
        pointerX = (e.clientX / Math.max(width, 1) - 0.5) * 2;
        pointerY = (e.clientY / Math.max(height, 1) - 0.5) * 2;
      },
      { passive: true }
    );

    resize();
    requestAnimationFrame(render);
  }

  /* -----------------------------------------------------------------------
   * 2. Delicate Floating Flower Petals
   * ----------------------------------------------------------------------- */
  function initPetals() {
    const layer = document.getElementById("petals-layer");
    if (!layer || prefersReducedMotion) return;

    layer.innerHTML = "";
    const count = isSmallScreen() ? 7 : 13;
    const tones = [
      "linear-gradient(135deg, rgba(255,232,241,0.82), rgba(242,174,202,0.52))",
      "linear-gradient(135deg, rgba(235,222,250,0.78), rgba(196,170,232,0.48))",
      "linear-gradient(135deg, rgba(255,246,238,0.76), rgba(243,205,194,0.46))",
    ];

    for (let i = 0; i < count; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      const size = 9 + Math.random() * 10;
      const duration = 14 + Math.random() * 14;
      const delay = -(Math.random() * duration);
      const drift = (Math.random() * 90 + 30) * (Math.random() > 0.5 ? 1 : -1);

      petal.style.left = Math.random() * 98 + "vw";
      petal.style.width = size + "px";
      petal.style.height = size * 0.72 + "px";
      petal.style.background = tones[i % tones.length];
      petal.style.setProperty("--drift-x", drift.toFixed(0) + "px");
      petal.style.animation = `petalFall ${duration.toFixed(1)}s linear ${delay.toFixed(1)}s infinite`;
      layer.appendChild(petal);
    }
  }

  /* -----------------------------------------------------------------------
   * 2b. Continuous Luxury Birthday Background (Balloons, Hearts, Ribbons, Bokeh)
   * ----------------------------------------------------------------------- */
  function initCelebrationBackground() {
    const layer = document.getElementById("celebration-bg-layer");
    if (!layer || prefersReducedMotion) return;

    layer.innerHTML = "";
    const small = isSmallScreen();

    // Dreamy glowing bokeh orbs
    const bokehColors = [
      "rgba(245, 196, 214, 0.55)",
      "rgba(201, 182, 228, 0.5)",
      "rgba(243, 223, 193, 0.42)",
    ];
    for (let i = 0; i < (small ? 3 : 5); i++) {
      const orb = document.createElement("span");
      orb.className = "bg-bokeh";
      const size = small ? 160 + Math.random() * 100 : 220 + Math.random() * 160;
      orb.style.width = size + "px";
      orb.style.height = size + "px";
      orb.style.left = (i * 22 + Math.random() * 8) + "%";
      orb.style.top = (12 + Math.random() * 70) + "%";
      orb.style.background = `radial-gradient(circle, ${bokehColors[i % bokehColors.length]}, transparent 70%)`;
      orb.style.animation = `bokehFloat ${(14 + Math.random() * 10).toFixed(1)}s ease-in-out ${(-Math.random() * 12).toFixed(1)}s infinite`;
      layer.appendChild(orb);
    }

    // Softly floating pearlescent balloons
    const balloonTones = [
      "radial-gradient(circle at 35% 28%, rgba(255,244,249,0.92), rgba(244,174,204,0.78) 58%, rgba(196,120,164,0.72) 100%)",
      "radial-gradient(circle at 35% 28%, rgba(248,242,255,0.92), rgba(202,178,236,0.76) 58%, rgba(148,118,196,0.7) 100%)",
      "radial-gradient(circle at 35% 28%, rgba(255,253,248,0.94), rgba(244,222,202,0.74) 60%, rgba(214,172,154,0.68) 100%)",
      "radial-gradient(circle at 35% 28%, rgba(255,250,253,0.94), rgba(245,204,222,0.74) 60%, rgba(216,156,192,0.68) 100%)",
    ];
    const balloonCount = small ? 5 : 9;
    for (let i = 0; i < balloonCount; i++) {
      const b = document.createElement("span");
      b.className = "bg-balloon";
      const w = small ? 30 + Math.random() * 18 : 36 + Math.random() * 24;
      const h = w * 1.24;
      const dur = 20 + Math.random() * 16;
      const delay = -(Math.random() * dur);
      const sway = (20 + Math.random() * 34) * (i % 2 === 0 ? 1 : -1);

      b.style.width = w.toFixed(0) + "px";
      b.style.height = h.toFixed(0) + "px";
      b.style.left = (4 + (i / balloonCount) * 88 + (Math.random() - 0.5) * 6).toFixed(1) + "vw";
      b.style.background = balloonTones[i % balloonTones.length];
      b.style.setProperty("--b-sway", sway.toFixed(0) + "px");
      b.style.setProperty("--b-opacity", small ? "0.46" : "0.58");
      b.style.animation = `balloonRise ${dur.toFixed(1)}s ease-in-out ${delay.toFixed(1)}s infinite`;

      const str = document.createElement("span");
      str.className = "balloon-string";
      b.appendChild(str);
      layer.appendChild(b);
    }

    // Tiny gently rising hearts
    const heartCount = small ? 6 : 12;
    for (let i = 0; i < heartCount; i++) {
      const h = document.createElement("span");
      h.className = "bg-mini-heart";
      h.textContent = i % 3 === 0 ? "♡" : "♥";
      const dur = 16 + Math.random() * 14;
      const delay = -(Math.random() * dur);
      const sway = (16 + Math.random() * 26) * (Math.random() > 0.5 ? 1 : -1);

      h.style.left = (4 + Math.random() * 92).toFixed(1) + "vw";
      h.style.fontSize = (10 + Math.random() * 9).toFixed(0) + "px";
      h.style.color = i % 2 === 0 ? "rgba(248, 194, 218, 0.65)" : "rgba(214, 192, 244, 0.62)";
      h.style.setProperty("--h-sway", sway.toFixed(0) + "px");
      h.style.setProperty("--h-opacity", small ? "0.56" : "0.72");
      h.style.animation = `miniHeartRise ${dur.toFixed(1)}s linear ${delay.toFixed(1)}s infinite`;
      layer.appendChild(h);
    }

    // Delicate tumbling satin ribbons
    const ribbonColors = [
      "linear-gradient(180deg, rgba(248,194,218,0.72), rgba(255,244,249,0.5))",
      "linear-gradient(180deg, rgba(206,184,238,0.7), rgba(248,242,255,0.48))",
      "linear-gradient(180deg, rgba(244,220,186,0.68), rgba(255,250,240,0.45))",
    ];
    const ribbonCount = small ? 5 : 10;
    for (let i = 0; i < ribbonCount; i++) {
      const r = document.createElement("span");
      r.className = "bg-ribbon";
      const dur = 13 + Math.random() * 11;
      const delay = -(Math.random() * dur);
      const sway = (28 + Math.random() * 44) * (Math.random() > 0.5 ? 1 : -1);

      r.style.left = (3 + Math.random() * 94).toFixed(1) + "vw";
      r.style.background = ribbonColors[i % ribbonColors.length];
      r.style.setProperty("--r-sway", sway.toFixed(0) + "px");
      r.style.animation = `ribbonDrift ${dur.toFixed(1)}s linear ${delay.toFixed(1)}s infinite`;
      layer.appendChild(r);
    }
  }

  /* -----------------------------------------------------------------------
   * 3. Real-Time 3D Faceted Rose-Quartz Heart (Zero-Dependency 3D Canvas)
   * ----------------------------------------------------------------------- */
  function init3DHeart() {
    const canvas = document.getElementById("heart-3d-canvas");
    const stage = document.getElementById("hero-heart-stage");
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const uSteps = isSmallScreen() ? 30 : 38;
    const vSteps = isSmallScreen() ? 10 : 12;

    // Generate parametric 3D volumetric heart mesh (smooth faceted crystal)
    function samplePoint(u, v) {
      const su = Math.sin(u);
      const hx = 16 * su * su * su;
      const hy =
        13 * Math.cos(u) -
        5 * Math.cos(2 * u) -
        2 * Math.cos(3 * u) -
        Math.cos(4 * u);
      const sv = Math.sin(v);
      const scale = 0.088;
      // Full, plump pillowed rose-quartz crystal heart dome
      const profile = Math.pow(Math.max(0.0, sv), 0.72);
      const x = hx * profile * scale;
      const y = (hy + 2.4) * profile * scale;
      const z = Math.cos(v) * 7.6 * scale * (0.9 + 0.1 * sv);
      return [x, -y, z];
    }

    const faces = [];
    for (let iu = 0; iu < uSteps; iu++) {
      const u0 = (iu / uSteps) * Math.PI * 2;
      const u1 = ((iu + 1) / uSteps) * Math.PI * 2;
      for (let iv = 0; iv < vSteps; iv++) {
        const v0 = (iv / vSteps) * Math.PI;
        const v1 = ((iv + 1) / vSteps) * Math.PI;
        const p00 = samplePoint(u0, v0);
        const p10 = samplePoint(u1, v0);
        const p11 = samplePoint(u1, v1);
        const p01 = samplePoint(u0, v1);

        // Two triangles per quad for jewel-cut facet reflections
        faces.push([p00, p10, p11]);
        faces.push([p00, p11, p01]);
      }
    }

    // Orbiting stardust ring particles
    const orbitStars = Array.from({ length: 42 }, (_, i) => ({
      angle: (i / 42) * Math.PI * 2,
      radius: 1.95 + Math.random() * 0.42,
      yOff: (Math.random() - 0.5) * 0.28,
      size: 1.1 + Math.random() * 1.9,
      twinkle: Math.random() * Math.PI * 2,
    }));

    let rotY = 0.22;
    let rotX = 0.12;
    let velY = 0;
    let velX = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let size = 320;
    let dpr = 1;

    function resize() {
      const rect = stage.getBoundingClientRect();
      const nextSize = Math.max(180, Math.min(rect.width || 300, rect.height || 300));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.floor(nextSize * nextDpr);
      const targetH = Math.floor(nextSize * nextDpr);
      if (canvas.width === targetW && canvas.height === targetH && size === nextSize) {
        return;
      }
      size = nextSize;
      dpr = nextDpr;
      canvas.width = targetW;
      canvas.height = targetH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(performance.now ? performance.now() : 0);
    }

    stage.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.008;
      velX = dy * 0.006;
      rotY += velY;
      rotX = Math.max(-0.65, Math.min(0.65, rotX + velX));
    });

    window.addEventListener("pointerup", () => {
      dragging = false;
    });

    function rotateVec(v, rx, ry) {
      const cy = Math.cos(ry);
      const sy = Math.sin(ry);
      const x1 = v[0] * cy + v[2] * sy;
      const z1 = -v[0] * sy + v[2] * cy;

      const cx = Math.cos(rx);
      const sx = Math.sin(rx);
      const y2 = v[1] * cx - z1 * sx;
      const z2 = v[1] * sx + z1 * cx;

      return [x1, y2, z2];
    }

    function normalize(v) {
      const l = Math.hypot(v[0], v[1], v[2]) || 1;
      return [v[0] / l, v[1] / l, v[2] / l];
    }

    const lightKey = normalize([0.48, -0.58, 0.72]);
    const lightFill = normalize([-0.68, 0.32, 0.55]);

    function drawOrbitBand(t, cx, cy, scale, frontHalf) {
      const tilt = -0.34;
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);

      for (let i = 0; i < orbitStars.length; i++) {
        const s = orbitStars[i];
        const a = s.angle + t * 0.42;
        const rx = Math.cos(a) * s.radius;
        const rz = Math.sin(a) * s.radius;
        const ry = s.yOff;
        // Tilt ring
        const tx = rx * ct - ry * st;
        const ty = rx * st + ry * ct;
        const tz = rz;

        if (frontHalf && tz < 0) continue;
        if (!frontHalf && tz >= 0) continue;

        const persp = 4.6 / (4.6 - tz);
        const px = cx + tx * scale * persp;
        const py = cy + ty * scale * persp;
        const twinkle = 0.45 + 0.55 * Math.sin(t * 2.6 + s.twinkle);
        const depthAlpha = frontHalf ? 0.92 : 0.42;

        ctx.fillStyle =
          i % 3 === 0
            ? `rgba(248, 228, 198, ${(twinkle * depthAlpha).toFixed(3)})`
            : i % 2 === 0
            ? `rgba(255, 214, 232, ${(twinkle * depthAlpha).toFixed(3)})`
            : `rgba(218, 200, 246, ${(twinkle * depthAlpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.size * persp * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function render(time) {
      const t = time * 0.001;
      ctx.clearRect(0, 0, size, size);

      if (!dragging && !prefersReducedMotion) {
        rotY += 0.0055 + velY * 0.1;
        rotX += (Math.sin(t * 0.7) * 0.08 - rotX) * 0.025 + velX * 0.1;
        velY *= 0.94;
        velX *= 0.94;
      }

      const cx = size / 2;
      const cy = size / 2 - 4 + (prefersReducedMotion ? 0 : Math.sin(t * 1.4) * 5);
      const scale = size * 0.275;
      const pulse = prefersReducedMotion ? 1 : 1 + Math.sin(t * 2.2) * 0.032;

      // Back half of orbiting stardust ring
      drawOrbitBand(t, cx, cy, scale, false);

      // Transform & shade heart facets
      const drawList = [];
      for (let i = 0; i < faces.length; i++) {
        const tri = faces[i];
        const v0 = rotateVec(tri[0], rotX, rotY);
        const v1 = rotateVec(tri[1], rotX, rotY);
        const v2 = rotateVec(tri[2], rotX, rotY);

        // Compute outward face normal
        const e1 = [v1[0] - v0[0], v1[1] - v0[1], v1[2] - v0[2]];
        const e2 = [v2[0] - v0[0], v2[1] - v0[1], v2[2] - v0[2]];
        let nx = e1[1] * e2[2] - e1[2] * e2[1];
        let ny = e1[2] * e2[0] - e1[0] * e2[2];
        let nz = e1[0] * e2[1] - e1[1] * e2[0];
        const nLen = Math.hypot(nx, ny, nz);
        if (nLen < 1e-6) continue;
        nx /= nLen;
        ny /= nLen;
        nz /= nLen;

        // Ensure normal faces camera-outward relative to centroid
        const mx = (v0[0] + v1[0] + v2[0]) / 3;
        const my = (v0[1] + v1[1] + v2[1]) / 3;
        const mz = (v0[2] + v1[2] + v2[2]) / 3;
        if (nx * mx + ny * my + nz * mz < 0) {
          nx = -nx;
          ny = -ny;
          nz = -nz;
        }

        // Back-face cull gently for solid crystal feel
        if (nz < -0.15) continue;

        const diffKey = Math.max(0, nx * lightKey[0] + ny * lightKey[1] + nz * lightKey[2]);
        const diffFill = Math.max(0, nx * lightFill[0] + ny * lightFill[1] + nz * lightFill[2]);
        const rim = Math.pow(Math.max(0, 1 - Math.abs(nz)), 2.2);

        // Blinn-Phong specular highlight
        const hx = lightKey[0];
        const hy = lightKey[1];
        const hz = lightKey[2] + 1;
        const hl = Math.hypot(hx, hy, hz) || 1;
        const spec = Math.pow(Math.max(0, (nx * hx + ny * hy + nz * hz) / hl), 22);

        drawList.push({
          v0, v1, v2, mz, diffKey, diffFill, rim, spec,
          lat: (my + 1.4) / 2.8,
        });
      }

      drawList.sort((a, b) => a.mz - b.mz);

      for (let i = 0; i < drawList.length; i++) {
        const f = drawList[i];
        const p0 = 4.6 / (4.6 - f.v0[2]);
        const p1 = 4.6 / (4.6 - f.v1[2]);
        const p2 = 4.6 / (4.6 - f.v2[2]);

        const x0 = cx + f.v0[0] * scale * pulse * p0;
        const y0 = cy + f.v0[1] * scale * pulse * p0;
        const x1 = cx + f.v1[0] * scale * pulse * p1;
        const y1 = cy + f.v1[1] * scale * pulse * p1;
        const x2 = cx + f.v2[0] * scale * pulse * p2;
        const y2 = cy + f.v2[1] * scale * pulse * p2;

        // Deep sculpted rose-quartz / blush-ruby / lavender iridescent crystal shading
        const mix = Math.max(0, Math.min(1, f.lat + f.diffFill * 0.35));
        const r = Math.min(255, Math.round(138 + 106 * f.diffKey + 28 * (1 - mix) + 75 * f.spec + 36 * f.rim));
        const g = Math.min(255, Math.round(52 + 96 * f.diffKey + 58 * mix + 98 * f.spec + 32 * f.rim));
        const b = Math.min(255, Math.round(112 + 86 * f.diffKey + 66 * mix + 82 * f.spec + 44 * f.rim));
        const alpha = (0.9 + 0.08 * f.rim + 0.02 * f.spec).toFixed(3);

        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.closePath();

        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(255,228,242,${(0.14 + f.spec * 0.52).toFixed(3)})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }

      // Crisp crystal specular glint on upper left lobe
      const glintX = cx - size * 0.09;
      const glintY = cy - size * 0.11;
      const glintR = size * 0.1;
      const grad = ctx.createRadialGradient(glintX, glintY, 0, glintX, glintY, glintR);
      grad.addColorStop(0, "rgba(255, 255, 255, 0.85)");
      grad.addColorStop(0.45, "rgba(255, 224, 240, 0.35)");
      grad.addColorStop(1, "rgba(255, 224, 240, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(glintX, glintY, glintR, 0, Math.PI * 2);
      ctx.fill();

      // Tiny 4-point star flare at the specular highlight
      ctx.save();
      ctx.strokeStyle = `rgba(255, 250, 245, ${(0.55 + 0.35 * Math.sin(t * 3.1)).toFixed(3)})`;
      ctx.lineWidth = 1.1;
      const arm = size * (0.045 + 0.015 * Math.sin(t * 2.4));
      ctx.beginPath();
      ctx.moveTo(glintX - arm, glintY);
      ctx.lineTo(glintX + arm, glintY);
      ctx.moveTo(glintX, glintY - arm);
      ctx.lineTo(glintX, glintY + arm);
      ctx.stroke();
      ctx.restore();

      // Front half of orbiting stardust ring
      drawOrbitBand(t, cx, cy, scale, true);

      if (!prefersReducedMotion) {
        requestAnimationFrame(render);
      }
    }

    if (typeof ResizeObserver === "function") {
      new ResizeObserver(() => resize()).observe(stage);
    }
    window.addEventListener("resize", resize, { passive: true });
    resize();
    if (!prefersReducedMotion) {
      requestAnimationFrame(render);
    }
  }

  /* -----------------------------------------------------------------------
   * 4. Fireworks, Silk Confetti & Floating Hearts FX Engine
   * ----------------------------------------------------------------------- */
  function createFXEngine() {
    const canvas = document.getElementById("fx-canvas");
    if (!canvas) {
      return {
        celebrate: () => {},
        sparkleAt: () => {},
      };
    }
    const ctx = canvas.getContext("2d");
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = 1;
    let rafId = null;
    const particles = [];

    const colors = [
      "#fbd0e1",
      "#f5a8c8",
      "#d6bef0",
      "#b79be0",
      "#f7e4c6",
      "#e8a898",
      "#fff7fb",
    ];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener("resize", resize, { passive: true });
    resize();

    function spawnFireworkBurst(x, y, count) {
      const baseColor = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
        const speed = 1.6 + Math.random() * 4.4;
        particles.push({
          type: "spark",
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.011 + Math.random() * 0.011,
          size: 1.8 + Math.random() * 2.2,
          color: Math.random() > 0.3 ? baseColor : colors[Math.floor(Math.random() * colors.length)],
        });
      }
    }

    function spawnConfetti(count) {
      for (let i = 0; i < count; i++) {
        particles.push({
          type: "confetti",
          x: Math.random() * width,
          y: -18 - Math.random() * height * 0.35,
          vx: (Math.random() - 0.5) * 2.4,
          vy: 2 + Math.random() * 3.1,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.14,
          w: 6 + Math.random() * 5,
          h: 3 + Math.random() * 3,
          life: 1,
          decay: 0.0038 + Math.random() * 0.0028,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    }

    function spawnFloatingHearts(count) {
      for (let i = 0; i < count; i++) {
        particles.push({
          type: "heart",
          x: width * (0.15 + Math.random() * 0.7),
          y: height * (0.55 + Math.random() * 0.35),
          vx: (Math.random() - 0.5) * 0.9,
          vy: -(1.2 + Math.random() * 1.9),
          size: 8 + Math.random() * 10,
          life: 1,
          decay: 0.0065 + Math.random() * 0.004,
          color: Math.random() > 0.4 ? "#f7b7d0" : "#d9c0f0",
        });
      }
    }

    function drawMiniHeart(x, y, s) {
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.35);
      ctx.bezierCurveTo(x - s, y - s * 0.4, x - s * 0.5, y - s * 1.05, x, y - s * 0.35);
      ctx.bezierCurveTo(x + s * 0.5, y - s * 1.05, x + s, y - s * 0.4, x, y + s * 0.35);
      ctx.fill();
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= p.decay;
        if (p.life <= 0 || p.y > height + 40) {
          particles.splice(i, 1);
          continue;
        }

        if (p.type === "spark") {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.985;
          p.vy = p.vy * 0.985 + 0.045;
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (0.4 + p.life * 0.7), 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === "confetti") {
          p.x += p.vx + Math.sin(p.rot) * 0.6;
          p.y += p.vy;
          p.rot += p.vrot;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = Math.min(1, p.life * 1.4);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot)));
          ctx.restore();
        } else if (p.type === "heart") {
          p.x += p.vx + Math.sin(p.y * 0.03) * 0.4;
          p.y += p.vy;
          ctx.globalAlpha = Math.max(0, p.life * 0.9);
          ctx.fillStyle = p.color;
          drawMiniHeart(p.x, p.y, p.size * 0.6);
        }
      }
      ctx.globalAlpha = 1;

      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        ctx.clearRect(0, 0, width, height);
      }
    }

    function ensureLoop() {
      if (!rafId && !prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function celebrate(intensity = "medium") {
      if (prefersReducedMotion) return;
      const bursts = intensity === "grand" ? 6 : 4;
      const sparkCount = isSmallScreen() ? 26 : 38;
      const confettiCount = intensity === "grand" ? (isSmallScreen() ? 55 : 95) : isSmallScreen() ? 36 : 64;

      spawnConfetti(confettiCount);
      spawnFloatingHearts(intensity === "grand" ? 16 : 10);

      for (let i = 0; i < bursts; i++) {
        setTimeout(() => {
          const bx = width * (0.16 + Math.random() * 0.68);
          const by = height * (0.16 + Math.random() * 0.36);
          spawnFireworkBurst(bx, by, sparkCount);
          ensureLoop();
        }, i * 320);
      }
      ensureLoop();
    }

    function sparkleAt(x, y) {
      if (prefersReducedMotion) return;
      spawnFireworkBurst(x, y, isSmallScreen() ? 14 : 20);
      ensureLoop();
    }

    // Continuous subtle distant fireworks & micro-confetti shimmer throughout the site
    if (!prefersReducedMotion) {
      // Immediate gentle welcome burst shortly after load
      setTimeout(() => {
        if (document.hidden) return;
        spawnFireworkBurst(width * 0.28, height * 0.24, isSmallScreen() ? 18 : 26);
        spawnFireworkBurst(width * 0.72, height * 0.22, isSmallScreen() ? 18 : 26);
        spawnConfetti(isSmallScreen() ? 10 : 18);
        spawnFloatingHearts(5);
        ensureLoop();
      }, 900);

      setInterval(() => {
        if (document.hidden) return;
        if (particles.length > 160) return;
        const bx = width * (0.14 + Math.random() * 0.72);
        const by = height * (0.1 + Math.random() * 0.28);
        spawnFireworkBurst(bx, by, isSmallScreen() ? 18 : 26);
        if (Math.random() > 0.25) spawnConfetti(isSmallScreen() ? 6 : 12);
        if (Math.random() > 0.35) spawnFloatingHearts(3);
        ensureLoop();
      }, 3600);
    }

    return { celebrate, sparkleAt };
  }

  /* -----------------------------------------------------------------------
   * 5. Scroll Reveal Observer & Timeline Spine Progress
   * ----------------------------------------------------------------------- */
  function initScrollReveals() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    const observeAll = () => {
      document
        .querySelectorAll(".reveal, .polaroid-card, .timeline-item")
        .forEach((el) => {
          if (!el.classList.contains("is-in")) {
            observer.observe(el);
          }
        });
    };

    observeAll();

    // Animated timeline vertical spine fill
    const timelineContainer = document.getElementById("timeline-container");
    const spineFill = document.getElementById("timeline-spine-fill");

    function updateSpine() {
      if (!timelineContainer || !spineFill) return;
      const rect = timelineContainer.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = Math.max(rect.height, 1);
      const progressed = vh * 0.68 - rect.top;
      const pct = Math.max(0, Math.min(100, (progressed / total) * 100));
      spineFill.style.height = pct.toFixed(1) + "%";
    }

    window.addEventListener("scroll", updateSpine, { passive: true });
    window.addEventListener("resize", updateSpine, { passive: true });
    updateSpine();

    return { observeAll, updateSpine };
  }

  // Expose cleanly on window.SayaAnimations
  window.SayaAnimations = {
    prefersReducedMotion,
    initStarfield,
    initPetals,
    initCelebrationBackground,
    init3DHeart,
    createFXEngine,
    initScrollReveals,
  };
})();
