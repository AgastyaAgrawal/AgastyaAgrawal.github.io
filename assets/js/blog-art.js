(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);

  const hash = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;
  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const fit = (c) => {
    const { width, height } = c.getBoundingClientRect();
    c.width = width * dpr;
    c.height = height * dpr;
    const x = c.getContext("2d");
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    return [x, width, height];
  };

  // Generative cover art: same title -> same picture.
  const styles = {
    orbits(x, w, h, r, hue) {
      const cx = w * (0.3 + r() * 0.4),
        cy = h * (0.35 + r() * 0.3);
      for (let i = 0; i < 7; i++) {
        const rx = 30 + i * (w / 14) * (0.8 + r() * 0.4),
          ry = rx * (0.3 + r() * 0.25),
          rot = r() * 0.6 - 0.3;
        x.strokeStyle = `hsla(${hue + i * 12},85%,70%,${0.55 - i * 0.05})`;
        x.lineWidth = 1.2;
        x.beginPath();
        x.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2);
        x.stroke();
        const a = r() * Math.PI * 2,
          px = cx + rx * Math.cos(a) * Math.cos(rot) - ry * Math.sin(a) * Math.sin(rot);
        const py = cy + rx * Math.cos(a) * Math.sin(rot) + ry * Math.sin(a) * Math.cos(rot);
        glow(x, px, py, 2 + r() * 4, `hsl(${hue + 40 + i * 20},90%,75%)`);
      }
      glow(x, cx, cy, 14, `hsl(${hue + 20},95%,70%)`);
    },
    waves(x, w, h, r, hue) {
      const f = [1 + r() * 2, 2 + r() * 3, 4 + r() * 4],
        p = [r() * 6, r() * 6, r() * 6];
      for (let i = 0; i < 34; i++) {
        const t = i / 34;
        x.strokeStyle = `hsla(${hue + t * 90},85%,${55 + t * 20}%,${0.15 + 0.6 * Math.sin(t * Math.PI)})`;
        x.lineWidth = 1.1;
        x.beginPath();
        for (let px = 0; px <= w; px += 4) {
          const u = px / w;
          const y =
            h * (0.2 + t * 0.6) +
            h * 0.12 * (Math.sin(u * f[0] * 3 + p[0] + t * 2) + 0.5 * Math.sin(u * f[1] * 3 + p[1] - t * 3) + 0.25 * Math.sin(u * f[2] * 3 + p[2]));
          px ? x.lineTo(px, y) : x.moveTo(px, y);
        }
        x.stroke();
      }
    },
    network(x, w, h, r, hue) {
      const pts = Array.from({ length: 34 }, () => [r() * w, r() * h, 1 + r() * 2.5]);
      for (const a of pts)
        for (const b of pts) {
          const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
          if (d < w * 0.18) {
            x.strokeStyle = `hsla(${hue + 30},80%,70%,${0.5 * (1 - d / (w * 0.18))})`;
            x.lineWidth = 0.8;
            x.beginPath();
            x.moveTo(a[0], a[1]);
            x.lineTo(b[0], b[1]);
            x.stroke();
          }
        }
      pts.forEach((p, i) => glow(x, p[0], p[1], p[2], `hsl(${hue + (i % 3) * 50},90%,75%)`));
    },
  };

  function glow(x, px, py, rad, color) {
    const g = x.createRadialGradient(px, py, 0, px, py, rad * 5);
    g.addColorStop(0, color);
    g.addColorStop(0.25, color.replace("hsl", "hsla").replace(")", ",.35)"));
    g.addColorStop(1, "transparent");
    x.fillStyle = g;
    x.beginPath();
    x.arc(px, py, rad * 5, 0, Math.PI * 2);
    x.fill();
  }

  function drawArt(c) {
    const [x, w, h] = fit(c);
    const i = +c.dataset.i || 0;
    const r = rng(hash(c.dataset.seed || "")),
      hue = [190, 215, 250, 275, 300, 325, 350][(i * 3) % 7];
    const bg = x.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, `hsl(${hue + 200},45%,7%)`);
    bg.addColorStop(1, `hsl(${hue},55%,16%)`);
    x.fillStyle = bg;
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < w / 4; i++) {
      x.fillStyle = `rgba(255,255,255,${r() * 0.7})`;
      x.fillRect(r() * w, r() * h, r() < 0.9 ? 1 : 2, r() < 0.9 ? 1 : 2);
    }
    Object.values(styles)[i % 3](x, w, h, r, hue);
  }

  const arts = document.querySelectorAll("canvas[data-seed]");
  const ro = new ResizeObserver((es) => es.forEach((e) => drawArt(e.target)));
  arts.forEach((c) => ro.observe(c));

  // Hero: drifting stars that link up like neurons.
  const hero = document.getElementById("cosmos");
  if (hero) {
    let x,
      w,
      h,
      stars,
      mouse = [0, 0],
      visible = true;
    const reset = () => {
      [x, w, h] = fit(hero);
      const r = rng(7);
      stars = Array.from({ length: Math.min(170, Math.floor((w * h) / 7000)) }, () => ({
        x: r() * w,
        y: r() * h,
        z: 0.3 + r() * 0.7,
        vx: (r() - 0.5) * 0.25,
        vy: (r() - 0.5) * 0.25,
        hue: [190, 265, 330][Math.floor(r() * 3)],
      }));
    };
    const frame = () => {
      x.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.x = (s.x + s.vx * s.z + w) % w;
        s.y = (s.y + s.vy * s.z + h) % h;
        s.px = s.x + mouse[0] * 30 * s.z;
        s.py = s.y + mouse[1] * 30 * s.z;
      }
      const L = Math.min(130, w / 7);
      x.lineWidth = 0.7;
      for (let i = 0; i < stars.length; i++)
        for (let j = i + 1; j < stars.length; j++) {
          const a = stars[i],
            b = stars[j],
            d = Math.hypot(a.px - b.px, a.py - b.py);
          if (d < L) {
            x.strokeStyle = `hsla(${a.hue},90%,75%,${0.35 * (1 - d / L) * a.z * b.z})`;
            x.beginPath();
            x.moveTo(a.px, a.py);
            x.lineTo(b.px, b.py);
            x.stroke();
          }
        }
      for (const s of stars) glow(x, s.px, s.py, 0.6 + s.z * 1.4, `hsl(${s.hue},95%,80%)`);
      if (!still && visible) requestAnimationFrame(frame);
    };
    reset();
    frame();
    new ResizeObserver(() => (reset(), still && frame())).observe(hero);
    new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was && !still) frame();
    }).observe(hero);
    addEventListener("pointermove", (e) => (mouse = [e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5]));
  }

  // Fade cards in as they scroll into view.
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), {
    threshold: 0.1,
  });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Tag filter.
  document.querySelectorAll(".blog-filter .chip").forEach((chip) =>
    chip.addEventListener("click", () => {
      document.querySelectorAll(".blog-filter .chip").forEach((c) => c.classList.toggle("active", c === chip));
      document.querySelectorAll(".post-grid .post-card").forEach((card) => {
        card.hidden = chip.dataset.tag && !card.dataset.tags.split(" ").includes(chip.dataset.tag);
      });
    })
  );
})();
