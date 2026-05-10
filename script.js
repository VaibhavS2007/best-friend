/* ════════════════════════════════════════════════════════════════════
   AURORA NIGHT — JAVASCRIPT
   "To My Favourite Person" bestfriend site
════════════════════════════════════════════════════════════════════ */

// ─── 1. AURORA CANVAS (animated northern lights) ──────────────────
(function initAurora() {
  const canvas = document.getElementById('aurora-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, t = 0;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Aurora bands config
  const bands = [
    { color: 'rgba(0, 245, 212, VAL)',  yBase: 0.25, amp: 0.08, freq: 0.0015, speed: 0.0003, width: 0.30 },
    { color: 'rgba(123, 47, 190, VAL)', yBase: 0.35, amp: 0.06, freq: 0.0018, speed: 0.0004, width: 0.25 },
    { color: 'rgba(38, 254, 220, VAL)', yBase: 0.20, amp: 0.05, freq: 0.0022, speed: 0.00025,width: 0.20 },
    { color: 'rgba(255, 112, 166, VAL)',yBase: 0.40, amp: 0.07, freq: 0.0012, speed: 0.00035,width: 0.22 },
    { color: 'rgba(108, 211, 252, VAL)',yBase: 0.30, amp: 0.09, freq: 0.0010, speed: 0.0002, width: 0.28 },
  ];

  function drawAurora() {
    ctx.clearRect(0, 0, W, H);
    t += 1;

    bands.forEach(band => {
      const yCenter = H * (band.yBase + 0.04 * Math.sin(t * band.speed * 50));
      const bandH   = H * band.width;

      // Draw vertical aurora curtain using multiple horizontal slices
      for (let x = 0; x <= W; x += 3) {
        const wave = Math.sin(x * band.freq + t * band.speed * 300) * (H * band.amp)
                   + Math.sin(x * band.freq * 2.3 + t * band.speed * 200 + 1) * (H * band.amp * 0.4);

        const yTop = yCenter + wave - bandH / 2;
        const yBot = yCenter + wave + bandH / 2;

        const grad = ctx.createLinearGradient(x, yTop, x, yBot);
        grad.addColorStop(0,   band.color.replace('VAL', '0'));
        grad.addColorStop(0.3, band.color.replace('VAL', '0.35'));
        grad.addColorStop(0.5, band.color.replace('VAL', '0.55'));
        grad.addColorStop(0.7, band.color.replace('VAL', '0.35'));
        grad.addColorStop(1,   band.color.replace('VAL', '0'));

        ctx.fillStyle = grad;
        ctx.fillRect(x, yTop, 4, yBot - yTop);
      }
    });
  }

  function loop() {
    drawAurora();
    requestAnimationFrame(loop);
  }
  loop();
})();

// ─── 2. STARS (background twinkling) ─────────────────────────────
(function initStars() {
  const container = document.getElementById('stars');
  if (!container) return;
  const count = 120;
  for (let i = 0; i < count; i++) {
    const s  = document.createElement('div');
    const sz = Math.random() * 2.5 + 0.5;
    s.className = 'star-dot';
    s.style.cssText = `
      left: ${Math.random() * 100}%;
      top:  ${Math.random() * 100}%;
      width:  ${sz}px;
      height: ${sz}px;
      --d:    ${(Math.random() * 3 + 2).toFixed(1)}s;
      --delay:${(Math.random() * 4).toFixed(1)}s;
      --op-from: ${(Math.random() * 0.3 + 0.1).toFixed(2)};
      --op-to:   ${(Math.random() * 0.5 + 0.5).toFixed(2)};
    `;
    container.appendChild(s);
  }
})();

// ─── 3. INTERACTIVE STARS (Written in the Stars page) ─────────────
(function initInteractiveStars() {
  const stars   = document.querySelectorAll('.i-star');
  const popup   = document.getElementById('star-popup');
  const noteIcon= document.getElementById('star-note-icon');
  const noteText= document.getElementById('star-note-text');
  const closeBtn= document.getElementById('star-close');
  if (!popup) return;

  stars.forEach(star => {
    star.addEventListener('click', () => {
      const color = star.dataset.color || '#00f5d4';
      const msg   = star.dataset.msg  || '';
      const glyph = star.textContent.trim();

      // Pop animation
      star.classList.add('popped');
      setTimeout(() => star.classList.remove('popped'), 400);

      // Fill popup
      noteIcon.textContent = glyph;
      noteIcon.style.color = color;
      noteText.textContent = msg;
      popup.querySelector('.star-note').style.boxShadow =
        `0 0 50px ${color}44, 0 0 0 1px ${color}33`;

      popup.classList.add('open');
    });
  });

  function closePopup() { popup.classList.remove('open'); }
  closeBtn.addEventListener('click', closePopup);
  popup.addEventListener('click', e => { if (e.target === popup) closePopup(); });
})();

// ─── 3. NAV DOTS active state ─────────────────────────────────────
(function initNavDots() {
  const sections = document.querySelectorAll('.page');
  const dots     = document.querySelectorAll('.dot');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        dots.forEach(d => d.classList.remove('active'));
        const id  = e.target.id;
        const dot = document.querySelector(`.dot[href="#${id}"]`);
        if (dot) dot.classList.add('active');
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => obs.observe(s));
})();

// ─── 4. FLIP CARDS ────────────────────────────────────────────────
(function initFlipCards() {
  document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
  });
})();

// ─── 5. BESTIE VOUCHERS ───────────────────────────────────────────
(function initVouchers() {
  const vouchers = document.querySelectorAll('.voucher');
  if (!vouchers.length) return;

  // ── Staggered entrance via IntersectionObserver ──
  const gridObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        vouchers.forEach((v, i) => {
          setTimeout(() => v.classList.add('visible'), i * 130);
        });
        gridObs.disconnect();
      }
    });
  }, { threshold: 0.15 });
  const grid = document.getElementById('vouchers-grid');
  if (grid) gridObs.observe(grid);

  // ── 3D tilt on mouse move ──
  vouchers.forEach(v => {
    v.addEventListener('mousemove', e => {
      if (v.classList.contains('redeemed')) return;
      const r    = v.getBoundingClientRect();
      const x    = (e.clientX - r.left) / r.width  - 0.5;
      const y    = (e.clientY - r.top)  / r.height - 0.5;
      v.style.transform = `perspective(600px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-4px)`;
      v.style.boxShadow = `0 16px 40px color-mix(in srgb, ${v.style.getPropertyValue('--v-color') || '#00f5d4'} 30%, rgba(0,0,0,0.5))`;
    });
    v.addEventListener('mouseleave', () => {
      if (v.classList.contains('redeemed')) return;
      v.style.transform = '';
      v.style.boxShadow = '';
    });
  });

  // ── Redeem button handler ──
  vouchers.forEach(v => {
    const btn   = v.querySelector('.voucher-btn');
    const stamp = v.querySelector('.voucher-stamp');
    const color = v.style.getPropertyValue('--v-color') || '#00f5d4';
    if (!btn) return;

    btn.addEventListener('click', () => {
      if (v.classList.contains('redeemed')) return;

      // 1 — Button spins
      btn.classList.add('spinning');
      btn.disabled = true;

      // 2 — Voucher shakes (slight delay so spin starts first)
      setTimeout(() => {
        v.classList.add('shaking');
      }, 150);

      // 3 — Stamp slams in + sparkles + fade to redeemed
      setTimeout(() => {
        v.classList.remove('shaking');
        stamp.classList.add('active');

        // spawn sparkles
        const rect  = v.getBoundingClientRect();
        const count = 18;
        for (let i = 0; i < count; i++) {
          const p     = document.createElement('div');
          p.className = 'v-sparkle';
          const angle = (i / count) * Math.PI * 2;
          const dist  = 50 + Math.random() * 70;
          const sz    = Math.random() * 8 + 4;
          p.style.cssText = `
            left:${rect.width * (0.2 + Math.random() * 0.6)}px;
            top:${rect.height * 0.5}px;
            width:${sz}px; height:${sz}px;
            background:${color};
            --sx:${(Math.cos(angle) * dist).toFixed(1)}px;
            --sy:${(Math.sin(angle) * dist).toFixed(1)}px;
            --dur:${(0.5 + Math.random() * 0.5).toFixed(2)}s;
            --sd:${(Math.random() * 0.15).toFixed(2)}s;
          `;
          v.appendChild(p);
          setTimeout(() => p.remove(), 900);
        }

        // mark used
        setTimeout(() => {
          v.classList.add('redeemed');
          btn.textContent = 'Used 💛';
          v.style.transform = '';
        }, 500);

      }, 650);
    });
  });
})();

// ─── 6. FORGIVE BUTTON + CONFETTI ─────────────────────────────────
(function initSorry() {
  const btn        = document.getElementById('forgive-btn');
  const msg        = document.getElementById('forgiven-msg');
  const container  = document.getElementById('confetti-container');
  if (!btn) return;

  const colors = ['#00f5d4','#ff70a6','#7B2FBE','#6cd3fc','#26fedc','#ffd700','#ffffff'];

  function spawnConfetti() {
    container.innerHTML = '';
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        top:  0;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        width: ${Math.random() * 8 + 4}px;
        height: ${Math.random() * 8 + 4}px;
        --dur:   ${(Math.random() * 1.5 + 1.2).toFixed(1)}s;
        --delay: ${(Math.random() * 0.8).toFixed(2)}s;
      `;
      container.appendChild(p);
    }
    // Clean up after animation
    setTimeout(() => { container.innerHTML = ''; }, 3500);
  }

  let forgiven = false;
  btn.addEventListener('click', () => {
    if (!forgiven) {
      forgiven = true;
      spawnConfetti();
      msg.classList.add('visible');
      btn.textContent = '🎉 Already forgiven!';
      btn.style.background = 'linear-gradient(135deg, #ffd700, #ff9a3c)';
    } else {
      spawnConfetti();
    }
  });
})();

// ─── 7. BOKEH ORBS (Thank You page) ──────────────────────────────
(function initBokeh() {
  const container = document.getElementById('bokeh-container');
  if (!container) return;

  const orbData = [
    { color: 'rgba(0,245,212,0.35)',  size: 120, x: '10%', y: '20%', tx: 30,  ty: -40, dur: 9,  delay: 0   },
    { color: 'rgba(123,47,190,0.3)',  size: 160, x: '70%', y: '15%', tx: -25, ty: 30,  dur: 11, delay: 1.5 },
    { color: 'rgba(108,211,252,0.25)',size: 100, x: '30%', y: '70%', tx: 20,  ty: -20, dur: 8,  delay: 0.8 },
    { color: 'rgba(38,254,220,0.3)',  size: 80,  x: '80%', y: '60%', tx: -30, ty: -35, dur: 12, delay: 2   },
    { color: 'rgba(255,112,166,0.2)', size: 140, x: '50%', y: '40%', tx: 15,  ty: 25,  dur: 10, delay: 0.3 },
    { color: 'rgba(0,245,212,0.2)',   size: 60,  x: '5%',  y: '80%', tx: 40,  ty: -15, dur: 7,  delay: 1   },
  ];

  orbData.forEach(o => {
    const el = document.createElement('div');
    el.className = 'bokeh-orb';
    el.style.cssText = `
      width:  ${o.size}px;
      height: ${o.size}px;
      background: ${o.color};
      left: ${o.x};
      top:  ${o.y};
      --tx:   ${o.tx}px;
      --ty:   ${o.ty}px;
      --dur:  ${o.dur}s;
      --delay:${o.delay}s;
    `;
    container.appendChild(el);
  });
})();

// ─── 8. ENTRANCE ANIMATIONS (Intersection Observer) ───────────────
(function initAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    .fade-up {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }
    .fade-up.visible {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    '.polaroid, .flip-card, .activity-tile, .verdict-card, .letter-card'
  );
  targets.forEach((el, i) => {
    el.classList.add('fade-up');
    el.style.transitionDelay = `${(i % 6) * 0.08}s`;
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(t => obs.observe(t));
})();
