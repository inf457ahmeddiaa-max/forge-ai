/* FORGE AI — orbital interface (Three.js particles + pointer-driven CSS depth) */
(() => {
  "use strict";

  const stage = document.getElementById("orbitalStage");
  if (!stage) return;

  const system = document.getElementById("orbitalSystem");
  const canvas = document.getElementById("orbitalCanvas");
  const core = document.getElementById("orbitalCore");
  const ripples = document.getElementById("coreRipples");
  const cards = [...stage.querySelectorAll(".float-card")];
  const rings = [...stage.querySelectorAll("[data-ring]")];
  const nodes = [...stage.querySelectorAll(".orbit-node")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const pointer = {
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    inside: false
  };

  const metrics = {
    width: 0,
    height: 0,
    cards: []
  };

  let stageVisible = true;
  let lastFrame = 0;
  let three = null;
  let frameId = null;

  /* ---------- Card + core feedback ---------- */

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const pathway = card.dataset.pathway;
      if (!pathway) return;
      document.dispatchEvent(new CustomEvent("forge:pathway", {
        detail: { pathway, source: "orbital" }
      }));
    });

    card.addEventListener("pointerenter", () => {
      card._hovered = true;
    });

    card.addEventListener("pointermove", (event) => {
      if (coarsePointer) return;
      const rect = card.getBoundingClientRect();
      const x = clamp((event.clientX - rect.left) / Math.max(1, rect.width), 0, 1);
      const y = clamp((event.clientY - rect.top) / Math.max(1, rect.height), 0, 1);
      card.style.setProperty("--spot-x", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--spot-y", `${(y * 100).toFixed(1)}%`);
      card._tiltX = (y - 0.5) * -12;
      card._tiltY = (x - 0.5) * 14;
    });

    card.addEventListener("pointerleave", () => {
      card._hovered = false;
      card._tiltX = 0;
      card._tiltY = 0;
    });

    card.addEventListener("focus", () => {
      card._hovered = true;
    });

    card.addEventListener("blur", () => {
      card._hovered = false;
    });
  });

  function addRipple(delay = 0, extraScale = 1) {
    if (!ripples) return;
    const ripple = document.createElement("span");
    ripple.className = "core-ripple";
    ripples.appendChild(ripple);

    if (window.gsap && !reduceMotion) {
      ripple.classList.add("core-ripple--js");
      window.gsap.fromTo(
        ripple,
        { scale: 0.5, autoAlpha: 0.9 },
        {
          scale: 2.65 + extraScale * 0.45,
          autoAlpha: 0,
          duration: 1.15 + extraScale * 0.18,
          delay,
          ease: "power2.out",
          onComplete: () => ripple.remove()
        }
      );
    } else {
      window.setTimeout(() => ripple.remove(), 1400);
    }
  }

  function pulseCore() {
    if (!reduceMotion) {
      addRipple(0, 0);
      addRipple(0.1, 1);
      addRipple(0.22, 2);

      if (window.gsap) {
        window.gsap.fromTo(
          core,
          { scale: 0.955 },
          { scale: 1, duration: 0.75, ease: "elastic.out(1, 0.38)", overwrite: true }
        );
        window.gsap.fromTo(
          core,
          { filter: "brightness(1)" },
          { filter: "brightness(1.22)", duration: 0.18, yoyo: true, repeat: 1, ease: "power1.inOut", overwrite: false }
        );
      } else {
        core.animate(
          [{ transform: "scale(0.955)" }, { transform: "scale(1)" }],
          { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)" }
        );
      }
    }
    if (three) three.burst();
  }

  core?.addEventListener("click", pulseCore);

  /* ---------- Pointer tracking ---------- */

  function onPointerMove(event) {
    if (reduceMotion) return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.targetX = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1.15, 1.15);
    pointer.targetY = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1.15, 1.15);
    pointer.inside = true;
  }

  function onPointerLeave() {
    pointer.inside = false;
    pointer.targetX = 0;
    pointer.targetY = 0;
  }

  stage.addEventListener("pointermove", onPointerMove, { passive: true });
  stage.addEventListener("pointerleave", onPointerLeave, { passive: true });
  stage.addEventListener("pointercancel", onPointerLeave, { passive: true });

  /* ---------- Measurements ---------- */

  function measure() {
    metrics.width = stage.clientWidth;
    metrics.height = stage.clientHeight;
    metrics.cards = cards.map((card) => ({
      el: card,
      x: card.offsetLeft + card.offsetWidth / 2,
      y: card.offsetTop + card.offsetHeight / 2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.68 + Math.random() * 0.34,
      depth: 0.5 + Math.random() * 0.8
    }));
    if (three) three.resize();
  }

  if ("ResizeObserver" in window) {
    new ResizeObserver(measure).observe(stage);
  } else {
    window.addEventListener("resize", measure, { passive: true });
  }
  window.addEventListener("load", measure, { once: true });

  /* ---------- Three.js particle field ---------- */

  function createParticleTexture(THREE) {
    const size = 64;
    const surface = document.createElement("canvas");
    surface.width = size;
    surface.height = size;
    const context = surface.getContext("2d");
    if (!context) return null;
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
    gradient.addColorStop(0.22, "rgba(255, 242, 234, 0.96)");
    gradient.addColorStop(0.5, "rgba(255, 170, 120, 0.58)");
    gradient.addColorStop(1, "rgba(255, 110, 52, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
    const texture = new THREE.CanvasTexture(surface);
    if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  }

  function initThree() {
    const THREE = window.THREE;
    if (!THREE || !canvas || reduceMotion) {
      if (canvas) canvas.hidden = true;
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch {
      canvas.hidden = true;
      return;
    }

    renderer.setClearColor(0x000000, 0);
    if (THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarsePointer ? 1.5 : 1.8));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 0, 9);

    const group = new THREE.Group();
    group.rotation.x = -0.4;
    scene.add(group);

    const texture = createParticleTexture(THREE);
    const lowPower = (navigator.hardwareConcurrency || 8) <= 4;
    const count = lowPower ? 84 : coarsePointer ? 96 : 168;
    const trail = 5;
    const positions = new Float32Array(count * trail * 3);
    const colors = new Float32Array(count * trail * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: coarsePointer ? 0.085 : 0.072,
      map: texture || null,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending
    });
    const points = new THREE.Points(geometry, material);
    group.add(points);

    const palette = [
      [1, 0.39, 0.17],
      [1, 0.57, 0.34],
      [1, 0.3, 0.1],
      [1, 0.72, 0.53]
    ];
    const particles = Array.from({ length: count }, (_, index) => ({
      radius: 1.42 + Math.random() * 1.95,
      angle: Math.random() * Math.PI * 2,
      speed: (0.045 + Math.random() * 0.105) * (Math.random() > 0.5 ? 1 : -1),
      inclination: (Math.random() - 0.5) * 1.5,
      wobble: Math.random() * Math.PI * 2,
      color: palette[index % palette.length]
    }));

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xf36b32,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    [
      { radius: 3.12, rotationX: 1.28, rotationY: 0.34, opacity: 0.15 },
      { radius: 2.34, rotationX: 1.08, rotationY: -0.5, opacity: 0.11 }
    ].forEach((config) => {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(config.radius, 0.0045, 4, 160),
        ringMaterial.clone()
      );
      mesh.material.opacity = config.opacity;
      mesh.rotation.x = config.rotationX;
      mesh.rotation.y = config.rotationY;
      group.add(mesh);
    });

    const burstCount = 74;
    const burstPositions = new Float32Array(burstCount * 3);
    const burstColors = new Float32Array(burstCount * 3);
    const burstGeometry = new THREE.BufferGeometry();
    burstGeometry.setAttribute("position", new THREE.BufferAttribute(burstPositions, 3));
    burstGeometry.setAttribute("color", new THREE.BufferAttribute(burstColors, 3));
    const burstMaterial = new THREE.PointsMaterial({
      size: coarsePointer ? 0.09 : 0.078,
      map: texture || null,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending
    });
    const burstPoints = new THREE.Points(burstGeometry, burstMaterial);
    burstPoints.visible = false;
    group.add(burstPoints);

    let burstParticles = [];

    function resize() {
      const width = Math.max(1, stage.clientWidth || stage.offsetWidth);
      const height = Math.max(1, stage.clientHeight || stage.offsetHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    function illuminate(index, color, fade) {
      const offset = index * 3;
      colors[offset] = color[0] * fade;
      colors[offset + 1] = color[1] * fade;
      colors[offset + 2] = color[2] * fade;
    }

    function updateParticles(time) {
      let vertex = 0;
      for (const particle of particles) {
        const angle = particle.angle + time * particle.speed;
        const sinInclination = Math.sin(particle.inclination);
        const cosInclination = Math.cos(particle.inclination);
        for (let step = 0; step < trail; step += 1) {
          const trailAngle = angle - Math.sign(particle.speed) * step * 0.03;
          const radius = particle.radius * (1 + Math.sin(time * 0.38 + particle.wobble + step * 0.16) * 0.014);
          positions[vertex * 3] = Math.cos(trailAngle) * radius;
          positions[vertex * 3 + 1] = Math.sin(trailAngle) * radius * sinInclination + Math.sin(time * 0.52 + particle.wobble) * 0.025;
          positions[vertex * 3 + 2] = Math.sin(trailAngle) * radius * cosInclination;
          const fade = Math.pow(1 - step / trail, 2.1) * (0.68 + Math.sin(time * 1.1 + particle.wobble) * 0.22);
          illuminate(vertex, particle.color, fade);
          vertex += 1;
        }
      }
      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.color.needsUpdate = true;
    }

    function spawnBurst() {
      burstParticles = Array.from({ length: burstCount }, (_, index) => {
        const angle = Math.random() * Math.PI * 2;
        const elevation = (Math.random() - 0.5) * 0.9;
        const speed = 0.018 + Math.random() * 0.06;
        return {
          x: Math.cos(angle) * 0.05,
          y: Math.sin(elevation) * 0.05,
          z: Math.sin(angle) * 0.05,
          vx: Math.cos(angle) * Math.cos(elevation) * speed,
          vy: Math.sin(elevation) * speed,
          vz: Math.sin(angle) * Math.cos(elevation) * speed,
          life: 1,
          decay: 0.012 + Math.random() * 0.018,
          color: palette[index % palette.length]
        };
      });
      burstPoints.visible = true;
    }

    function updateBurst(delta) {
      if (!burstPoints.visible) return;
      let alive = 0;
      burstParticles.forEach((particle, index) => {
        if (particle.life > 0) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.z += particle.vz;
          particle.vx *= 0.985;
          particle.vy *= 0.985;
          particle.vz *= 0.985;
          particle.life = Math.max(0, particle.life - particle.decay * delta * 60);
          alive += 1;
        }
        const offset = index * 3;
        burstPositions[offset] = particle.x;
        burstPositions[offset + 1] = particle.y;
        burstPositions[offset + 2] = particle.z;
        const fade = Math.max(0, particle.life) ** 2;
        burstColors[offset] = particle.color[0] * fade;
        burstColors[offset + 1] = particle.color[1] * fade;
        burstColors[offset + 2] = particle.color[2] * fade;
      });
      burstGeometry.attributes.position.needsUpdate = true;
      burstGeometry.attributes.color.needsUpdate = true;
      if (!alive) burstPoints.visible = false;
    }

    resize();
    if ("ResizeObserver" in window) {
      new ResizeObserver(resize).observe(stage);
    } else {
      window.addEventListener("resize", resize, { passive: true });
    }

    return {
      resize,
      burst: spawnBurst,
      render(time, px, py, delta) {
        if (!stageVisible || document.hidden) return;
        group.rotation.z = Math.sin(time * 0.075) * 0.09;
        group.rotation.x = -0.4 + py * 0.13;
        group.rotation.y = px * 0.2;
        updateParticles(time);
        updateBurst(delta);
        renderer.render(scene, camera);
      }
    };
  }

  /* ---------- Animation loop ---------- */

  function frame(now) {
    const delta = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
    lastFrame = now;
    const ease = 1 - Math.exp(-delta * 7.5);
    pointer.x += (pointer.targetX - pointer.x) * ease;
    pointer.y += (pointer.targetY - pointer.y) * ease;

    const time = now / 1000;
    const ambientX = pointer.inside ? 0 : Math.sin(time * 0.27) * 0.075;
    const ambientY = pointer.inside ? 0 : Math.cos(time * 0.23) * 0.055;
    const px = clamp(pointer.x + ambientX, -1, 1);
    const py = clamp(pointer.y + ambientY, -1, 1);
    const disposed = Math.min(1, Math.hypot(px, py));

    system.style.setProperty("--tilt-x", `${(-py * 5.4).toFixed(2)}deg`);
    system.style.setProperty("--tilt-y", `${(px * 6.8).toFixed(2)}deg`);
    stage.style.setProperty("--glow-strength", (0.42 + disposed * 0.58).toFixed(3));
    core.style.setProperty("--core-x", `${(px * 8.5).toFixed(2)}px`);
    core.style.setProperty("--core-y", `${(py * 7.5).toFixed(2)}px`);

    rings.forEach((ring) => {
      const depth = Number(ring.dataset.depth) || 0.25;
      ring.style.setProperty("--ring-x", `${(px * depth * 13).toFixed(2)}px`);
      ring.style.setProperty("--ring-y", `${(py * depth * 11).toFixed(2)}px`);
    });

    nodes.forEach((node, index) => {
      const depth = Number(node.dataset.depth) || 0.4;
      const drift = Math.sin(time * 0.6 + index * 1.8) * 2.4;
      node.style.setProperty("--node-x", `${(px * depth * 18 + drift).toFixed(2)}px`);
      node.style.setProperty("--node-y", `${(py * depth * 14).toFixed(2)}px`);
    });

    const pointerPx = ((px + 1) / 2) * metrics.width;
    const pointerPy = ((py + 1) / 2) * metrics.height;
    const proximityRange = Math.max(170, metrics.width * 0.44);

    metrics.cards.forEach((item) => {
      const card = item.el;
      const floatX = Math.sin(time * item.speed * 0.62 + item.phase) * 2.8;
      const floatY = Math.cos(time * item.speed * 0.78 + item.phase * 1.4) * 3.4;
      let pushX = 0;
      let pushY = 0;

      if (!coarsePointer) {
        const dx = item.x - pointerPx;
        const dy = item.y - pointerPy;
        const distance = Math.hypot(dx, dy);
        if (distance < proximityRange && distance > 0.001) {
          const force = Math.pow(1 - distance / proximityRange, 2);
          pushX = (dx / distance) * force * 14;
          pushY = (dy / distance) * force * 14;
        }
      }

      const hovered = card._hovered || card === document.activeElement;
      const tiltX = hovered ? card._tiltX || 0 : py * -4;
      const tiltY = hovered ? card._tiltY || 0 : px * 5;
      const x = floatX + pushX + px * item.depth * 3.4;
      const y = floatY + pushY + py * item.depth * 2.6;
      card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
    });

    if (three) three.render(time, px, py, delta);
    if (stageVisible) frameId = window.requestAnimationFrame(frame);
    else frameId = null;
  }

  function start() {
    if (reduceMotion) return;
    if (frameId) return;
    lastFrame = 0;
    frameId = window.requestAnimationFrame(frame);
  }

  function stop() {
    if (frameId) window.cancelAnimationFrame(frameId);
    frameId = null;
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      stageVisible = entry.isIntersecting;
      if (stageVisible) start();
      else stop();
    }, { rootMargin: "140px" });
    observer.observe(stage);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (stageVisible) start();
  });

  /* ---------- Boot ---------- */

  measure();
  three = initThree();
  if (!reduceMotion) start();

  window.addEventListener("pagehide", stop, { once: true });
})();
