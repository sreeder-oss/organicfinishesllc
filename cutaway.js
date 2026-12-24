    (function () {
      'use strict';

      const LAYERS = [
        {
          id: 'framing',
          num: '01',
          shortLabel: 'Framing',
          title: 'Framing / Studs',
          material: 'Structural Wood or Metal Stud Wall Cavity (16" o.c.)',
          zone: 'Dry Side ,  Structural Cavity',
          isHero: false,
          color: '#b9936c',
          sideColor: '#8d6b4a',
          topColor: '#d3b28e',
          widthRatio: 1.55,
          role: 'Forms the load-bearing skeleton of the shower enclosure and houses concealed plumbing lines, blocking, and wall cavity air space.',
          why: 'Wood studs swell, rot, and harbor mold when exposed to persistent moisture; metal studs corrode. Keeping this zone completely dry preserves structural integrity for decades.',
          wetSpec: 'Zero water tolerance; must remain isolated behind primary waterproofing.',
          drySpec: 'Structural framing cavity must remain dry and ventilated.',
          continuity: 'Verify plumb framing and solid blocking before board installation so seams stay tight and crack-free.',
          bars: { water: 5, flex: 15, wear: 20 }
        },
        {
          id: 'substrate',
          num: '02',
          shortLabel: 'Substrate',
          title: 'Substrate Board',
          material: 'Cement Board or Waterproof Backer Board (Rigid Base)',
          zone: 'Dry Side ,  Rigid Core',
          isHero: false,
          color: '#9aa0a3',
          sideColor: '#6f7578',
          topColor: '#bcc2c5',
          widthRatio: 1.15,
          role: 'Provides a dimensionally stable, moisture-resistant rigid panel fastened tightly to studs to carry the full plaster and waterproofing stack.',
          why: 'Standard drywall softens and collapses behind wet-area finishes. Cement or foam backer boards resist deformation under daily temperature and humidity swings.',
          wetSpec: 'Moisture-tolerant core, but seams and fasteners remain leak paths without sealing.',
          drySpec: 'Shields studs from minor incidental humidity and stabilizes microcement.',
          continuity: 'All panel joints require staggered layout and sealed transitions with mesh tape before applying membrane.',
          bars: { water: 35, flex: 18, wear: 40 }
        },
        {
          id: 'primer-tape',
          num: '03',
          shortLabel: 'Primer/Tape',
          title: 'Primer & Joint Tape',
          material: 'Alkali-Resistant Mesh / Waterproofing Band & Bonding Primer',
          zone: 'Reinforced Seam Plane',
          isHero: false,
          color: '#c7b88d',
          sideColor: '#9c8f68',
          topColor: '#ddd0aa',
          widthRatio: 0.72,
          role: 'Mechanically bridges board joints, inside corners, curb transitions, niches, and fastener penetrations while promoting uniform chemical adhesion.',
          why: 'Most shower leaks begin at corners, seams, and screw heads where rigid panels shift microscopically. Tape turns separate boards into a unified surface.',
          wetSpec: 'Seals seam gaps and screw heads prior to continuous membrane coating.',
          drySpec: 'Stops differential movement from telegraphing cracks into the membrane.',
          continuity: 'Reinforce every change of plane (wall-to-wall, wall-to-pan, bench, niche) and valve penetration with compatible band.',
          bars: { water: 58, flex: 76, wear: 32 }
        },
        {
          id: 'membrane',
          num: '04',
          shortLabel: 'Membrane ★',
          title: 'Liquid Waterproof Membrane',
          material: 'Continuous Flexible Elastomeric / Liquid-Applied Barrier',
          zone: 'Hero Waterproof Barrier',
          isHero: true,
          color: '#49a33d',
          sideColor: '#2e7226',
          topColor: '#69bd5d',
          widthRatio: 0.86,
          role: 'Creates a seamless, flexible elastomeric shield that physically blocks liquid water and vapor transmission from reaching the substrate while bonding directly to microcement above.',
          why: 'Sealers wear over time and hairline cracks can form in rigid finishes. The waterproof membrane is the true functional leak barrier, the reason a microcement shower protects framing like a sealed vessel.',
          wetSpec: 'Primary liquid & vapor barrier; deflects pressurized moisture and hairline infiltration.',
          drySpec: 'Keeps backing board, seams, and framing cavity at 0% liquid water exposure.',
          continuity: 'Critical requirement: Membranes require full continuous coverage across seams, corners, niches, benches, curbs, and pipe penetrations with manufacturer-specified wet mil thickness.',
          bars: { water: 100, flex: 95, wear: 28 }
        },
        {
          id: 'base-mc',
          num: '05',
          shortLabel: 'Base Coat',
          title: 'Base Microcement + Fiberglass Mesh',
          material: 'Polymer-Modified Structural Leveling Coats & Embedded Mesh',
          zone: 'Structural Finish Plane',
          isHero: false,
          color: '#b6b0a6',
          sideColor: '#8d877e',
          topColor: '#cec8be',
          widthRatio: 1.05,
          role: 'Two or more reinforced structural plaster coats with embedded alkali-resistant fiberglass mesh that flatten the surface and distribute tensile stress.',
          why: 'Creates the monolithic, grout-free strength of architectural microcement while locking mechanically over the waterproof membrane.',
          wetSpec: 'Dense polymer-modified matrix slows wicking, though not a standalone leak stop.',
          drySpec: 'Shields the membrane beneath from impact, abrasion, and thermal stress.',
          continuity: 'Overlap mesh edges properly without ridges; keep surface bond clean before applying decorative finish coats.',
          bars: { water: 62, flex: 68, wear: 74 }
        },
        {
          id: 'finish-mc',
          num: '06',
          shortLabel: 'Finish Coat',
          title: 'Finish Microcement Coats',
          material: 'Hand-Troweled Fine Mineral Decorative Plaster Coats',
          zone: 'Wet Side ,  Aesthetic Layer',
          isHero: false,
          color: '#dfd8cc',
          sideColor: '#b7afa1',
          topColor: '#efeae0',
          widthRatio: 0.9,
          role: 'Delivers the signature Organic Finishes LLC hand-troweled stone movement, organic mineral tonal variation, and tactile honed warmth.',
          why: 'Provides refined architectural aesthetics without grout lines, while its fine aggregate density gives a smooth, low-porosity canvas for the protective topcoat.',
          wetSpec: 'Naturally mineral-rich surface; requires proper sealing to resist soap film and water uptake.',
          drySpec: 'Adds sacrificial decorative thickness above the structural base coat.',
          continuity: 'Apply in thin, tight troweled passes and cure thoroughly prior to 2K sealer application.',
          bars: { water: 52, flex: 44, wear: 82 }
        },
        {
          id: 'sealer',
          num: '07',
          shortLabel: '2K Sealer',
          title: '2K Polyurethane / Sealer Topcoat',
          material: 'Two-Component Hydrophobic Aliphatic PU Protective Clearcoat',
          zone: 'Wet Side ,  Surface Defense',
          isHero: false,
          color: '#6f9eb2',
          sideColor: '#487488',
          topColor: '#9ec4d5',
          widthRatio: 0.44,
          role: 'Forms the outermost transparent protective film that causes shower water to bead up and roll off while resisting soaps, shampoos, body oils, and daily scrubbing.',
          why: 'Keeps the finish effortless to clean and stain-free, yet even the best topcoat is a wear layer, not the sole waterproofing line. That is why Layer 04 sits underneath.',
          wetSpec: 'High water beading, chemical resistance, and stain defense for daily shower use.',
          drySpec: 'Minimizes moisture entering microcement pores during normal service.',
          continuity: 'Maintain on schedule with pH-neutral cleaners; reseal high-wear zones before dulling exposes finish coats.',
          bars: { water: 86, flex: 55, wear: 96 }
        }
      ];

      const state = {
        selectedIndex: 3,
        hoverIndex: -1,
        playing: true,
        stressTest: false,
        scratchMode: false,
        explodeTarget: 0.18,
        explodeCurrent: 0.18,
        blockedCount: 0,
        lastTime: 0,
        elapsed: 0
      };

      const canvas = document.getElementById('assemblyCanvas');
      const ctx = canvas.getContext('2d');
      const playPauseBtn = document.getElementById('playPauseBtn');
      const playPauseIcon = document.getElementById('playPauseIcon');
      const playPauseLabel = document.getElementById('playPauseLabel');
      const stressTestBtn = document.getElementById('stressTestBtn');
      const scratchToggleBtn = document.getElementById('scratchToggleBtn');
      const explodeSlider = document.getElementById('explodeSlider');
      const explodeValue = document.getElementById('explodeValue');
      const layerPillsContainer = document.getElementById('layerPills');
      const prevLayerBtn = document.getElementById('prevLayerBtn');
      const nextLayerBtn = document.getElementById('nextLayerBtn');
      const simStatusDot = document.getElementById('simStatusDot');
      const simStatusText = document.getElementById('simStatusText');
      const blockedCounter = document.getElementById('blockedCounter');
      const dryCavityStatus = document.getElementById('dryCavityStatus');

      const inspIndexBadge = document.getElementById('inspIndexBadge');
      const inspZoneBadge = document.getElementById('inspZoneBadge');
      const inspTitle = document.getElementById('inspTitle');
      const inspMaterial = document.getElementById('inspMaterial');
      const inspRole = document.getElementById('inspRole');
      const inspWhy = document.getElementById('inspWhy');
      const inspCallout = document.getElementById('inspCallout');
      const inspWetSpec = document.getElementById('inspWetSpec');
      const inspDrySpec = document.getElementById('inspDrySpec');
      const inspContinuity = document.getElementById('inspContinuity');
      const barWater = document.getElementById('barWater');
      const barFlex = document.getElementById('barFlex');
      const barWear = document.getElementById('barWear');
      const valWater = document.getElementById('valWater');
      const valFlex = document.getElementById('valFlex');
      const valWear = document.getElementById('valWear');

      let layerGeoms = [];
      let canvasWidth = 800;
      let canvasHeight = 390;
      let dpr = 1;

      const droplets = [];
      const ripples = [];
      const splashes = [];
      let spawnAccum = 0;

      function buildLayerPills() {
        layerPillsContainer.innerHTML = '';
        LAYERS.forEach((layer, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'layer-pill' + (layer.isHero ? ' hero-pill' : '') + (idx === state.selectedIndex ? ' active' : '');
          btn.setAttribute('role', 'tab');
          btn.setAttribute('aria-selected', idx === state.selectedIndex ? 'true' : 'false');
          btn.dataset.index = String(idx);

          const swatch = document.createElement('span');
          swatch.className = 'pill-swatch';
          swatch.style.backgroundColor = layer.color;

          const label = document.createElement('span');
          label.textContent = layer.num + ' ' + layer.shortLabel;

          btn.appendChild(swatch);
          btn.appendChild(label);
          btn.addEventListener('click', () => selectLayer(idx));
          layerPillsContainer.appendChild(btn);
        });
      }

      function updateStatusUI() {
        simStatusDot.className = 'status-dot';
        if (!state.playing) {
          simStatusDot.classList.add('paused');
          simStatusText.textContent = 'Paused • ' + (state.scratchMode ? 'Hairline Scratch Active' : 'Standard Assembly');
        } else if (state.stressTest && state.scratchMode) {
          simStatusDot.classList.add('stress');
          simStatusText.textContent = 'Stress Test + Hairline Scratch • Membrane Holding';
        } else if (state.stressTest) {
          simStatusDot.classList.add('stress');
          simStatusText.textContent = 'Water Stress Test Active • High-Flow Pressure';
        } else if (state.scratchMode) {
          simStatusText.textContent = 'Hairline Scratch Active • Blocked at Layer 04';
        } else {
          simStatusText.textContent = 'Simulation Running • Standard Shower Flow';
        }
        blockedCounter.textContent = 'Membrane Blocks: ' + state.blockedCount;
        dryCavityStatus.textContent = 'Dry Cavity Moisture: 0%';
      }

      function selectLayer(index) {
        const clamped = ((index % LAYERS.length) + LAYERS.length) % LAYERS.length;
        state.selectedIndex = clamped;
        const layer = LAYERS[clamped];

        const pills = layerPillsContainer.querySelectorAll('.layer-pill');
        pills.forEach((pill, i) => {
          const isActive = i === clamped;
          pill.classList.toggle('active', isActive);
          pill.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

        inspIndexBadge.textContent = 'Layer ' + layer.num + ' of 07';
        inspIndexBadge.classList.toggle('hero', layer.isHero);
        inspZoneBadge.textContent = layer.zone;
        inspZoneBadge.classList.toggle('hero', layer.isHero);
        inspTitle.textContent = layer.title;
        inspMaterial.textContent = layer.material;
        inspRole.textContent = layer.role;
        inspWhy.textContent = layer.why;
        inspCallout.classList.toggle('hero', layer.isHero);
        inspWetSpec.textContent = layer.wetSpec;
        inspDrySpec.textContent = layer.drySpec;
        inspContinuity.textContent = layer.continuity;

        barWater.style.width = layer.bars.water + '%';
        barFlex.style.width = layer.bars.flex + '%';
        barWear.style.width = layer.bars.wear + '%';
        barWater.classList.toggle('hero', layer.isHero);
        barFlex.classList.toggle('hero', layer.isHero);
        barWear.classList.toggle('hero', layer.isHero);
        valWater.textContent = layer.bars.water + '%';
        valFlex.textContent = layer.bars.flex + '%';
        valWear.textContent = layer.bars.wear + '%';
      }

      playPauseBtn.addEventListener('click', () => {
        state.playing = !state.playing;
        playPauseBtn.setAttribute('aria-pressed', String(state.playing));
        playPauseLabel.textContent = state.playing ? 'Pause' : 'Play';
        if (state.playing) {
          playPauseIcon.innerHTML = '<rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect>';
        } else {
          playPauseIcon.innerHTML = '<polygon points="6,4 20,12 6,20"></polygon>';
        }
        updateStatusUI();
      });

      stressTestBtn.addEventListener('click', () => {
        state.stressTest = !state.stressTest;
        stressTestBtn.classList.toggle('active-stress', state.stressTest);
        stressTestBtn.setAttribute('aria-pressed', String(state.stressTest));
        updateStatusUI();
      });

      scratchToggleBtn.addEventListener('click', () => {
        state.scratchMode = !state.scratchMode;
        scratchToggleBtn.classList.toggle('active-scratch', state.scratchMode);
        scratchToggleBtn.setAttribute('aria-pressed', String(state.scratchMode));
        if (state.scratchMode && state.explodeCurrent < 0.14) {
          state.explodeTarget = 0.24;
          explodeSlider.value = '24';
          explodeValue.textContent = '24%';
        }
        updateStatusUI();
      });

      explodeSlider.addEventListener('input', (e) => {
        const val = Number(e.target.value);
        state.explodeTarget = val / 100;
        explodeValue.textContent = val + '%';
      });

      prevLayerBtn.addEventListener('click', () => selectLayer(state.selectedIndex - 1));
      nextLayerBtn.addEventListener('click', () => selectLayer(state.selectedIndex + 1));

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        canvasWidth = Math.max(300, Math.floor(rect.width));
        canvasHeight = Math.max(290, Math.floor(rect.height));
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(canvasWidth * dpr);
        canvas.height = Math.round(canvasHeight * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        computeLayout();
      }

      function computeLayout() {
        const totalRatio = LAYERS.reduce((sum, l) => sum + l.widthRatio, 0);
        const padLeft = canvasWidth < 520 ? 18 : 34;
        const padRight = canvasWidth < 520 ? 68 : 112;
        const availableW = Math.max(200, canvasWidth - padLeft - padRight);

        const skewX = canvasWidth < 520 ? 18 : 28;
        const skewY = canvasWidth < 520 ? -16 : -24;
        const baseWallH = Math.min(224, Math.max(158, canvasHeight - 130));
        const baseTopY = Math.round((canvasHeight - baseWallH) * 0.5 + 14);

        const maxGap = Math.min(25, availableW * 0.044);
        const gap = maxGap * state.explodeCurrent;
        const totalGaps = gap * (LAYERS.length - 1);

        const maxSliceSpace = Math.max(140, availableW - totalGaps - skewX - 18);
        const pxPerRatio = maxSliceSpace / totalRatio;

        const assemblyTotalW = maxSliceSpace + totalGaps + skewX;
        let xCursor = padLeft + Math.max(0, (availableW - assemblyTotalW) * 0.36);

        layerGeoms = LAYERS.map((layer, idx) => {
          const w = layer.widthRatio * pxPerRatio;
          const isSelected = idx === state.selectedIndex;
          const isHover = idx === state.hoverIndex;
          const liftY = (isSelected ? -7 : (isHover ? -3 : 0));

          const g = {
            idx,
            layer,
            x: xCursor,
            w,
            y: baseTopY + liftY,
            h: baseWallH,
            skewX,
            skewY,
            rightX: xCursor + w
          };
          xCursor += w + gap;
          return g;
        });
      }

      function getLayerAtPoint(px, py) {
        for (let i = layerGeoms.length - 1; i >= 0; i--) {
          const g = layerGeoms[i];
          const minX = g.x;
          const maxX = g.x + g.w + g.skewX * 0.85;
          const minY = g.y + g.skewY - 4;
          const maxY = g.y + g.h + 4;
          if (px >= minX && px <= maxX && py >= minY && py <= maxY) {
            return i;
          }
        }
        return -1;
      }

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const hit = getLayerAtPoint(e.clientX - rect.left, e.clientY - rect.top);
        if (hit !== state.hoverIndex) {
          state.hoverIndex = hit;
          canvas.style.cursor = hit >= 0 ? 'pointer' : 'default';
        }
      });

      canvas.addEventListener('pointerleave', () => {
        state.hoverIndex = -1;
        canvas.style.cursor = 'default';
      });

      canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const hit = getLayerAtPoint(e.clientX - rect.left, e.clientY - rect.top);
        if (hit >= 0) selectLayer(hit);
      });

      function spawnDroplet() {
        if (!layerGeoms.length) return;
        const sealer = layerGeoms[6];
        const sourceX = Math.min(canvasWidth - 10, sealer.rightX + sealer.skewX + (canvasWidth < 520 ? 48 : 82));
        const crackY = sealer.y + sealer.h * 0.43;

        const targetIsCrack = state.scratchMode && Math.random() < (state.stressTest ? 0.56 : 0.44);
        const targetY = targetIsCrack
          ? crackY + (Math.random() - 0.5) * 14
          : sealer.y + 18 + Math.random() * (sealer.h - 46);

        const speedScale = state.stressTest ? 1.48 : 1.0;
        const dx = (sealer.rightX + sealer.skewX * 0.45) - sourceX;
        const vx = (dx / (0.62 / speedScale)) * (0.85 + Math.random() * 0.3);
        const vy = ((targetY - (sealer.y + 16)) / 0.9) * (0.8 + Math.random() * 0.35);

        droplets.push({
          x: sourceX + (Math.random() - 0.5) * 8,
          y: Math.max(sealer.y - 6, targetY - (20 + Math.random() * 34)),
          vx,
          vy,
          r: (state.stressTest ? 3.2 : 2.7) + Math.random() * 1.4,
          mode: 'flying',
          isCrackTarget: targetIsCrack,
          alpha: 0.92,
          life: 0,
          maxLife: 4.5
        });
      }

      function addRipple(x, y, color, maxR) {
        ripples.push({ x, y, r: 2, maxR: maxR || 20, alpha: 0.95, color });
      }

      function addSplash(x, y, dirX, count, color) {
        for (let i = 0; i < count; i++) {
          const angle = (dirX > 0 ? 0 : Math.PI) + (Math.random() - 0.5) * 1.7;
          const speed = 35 + Math.random() * 75;
          splashes.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 18,
            r: 1.2 + Math.random() * 1.5,
            alpha: 0.85,
            color,
            life: 0,
            maxLife: 0.32 + Math.random() * 0.25
          });
        }
      }

      function updateSimulation(dt) {
        state.explodeCurrent += (state.explodeTarget - state.explodeCurrent) * Math.min(1, dt * 10);
        computeLayout();
        if (!state.playing || !layerGeoms.length) return;

        state.elapsed += dt;
        const membrane = layerGeoms[3];
        const sealer = layerGeoms[6];
        const sealerFaceX = sealer.rightX + sealer.skewX * 0.38;
        const membraneFaceX = membrane.rightX + membrane.skewX * 0.38;

        const rate = state.stressTest ? 18 : 6.8;
        spawnAccum += dt * rate;
        while (spawnAccum >= 1) {
          spawnAccum -= 1;
          spawnDroplet();
        }

        for (let i = droplets.length - 1; i >= 0; i--) {
          const d = droplets[i];
          d.life += dt;

          if (d.mode === 'flying') {
            d.vy += (state.stressTest ? 180 : 120) * dt;
            d.x += d.vx * dt;
            d.y += d.vy * dt;

            if (d.x <= sealerFaceX) {
              d.x = sealerFaceX;
              if (d.isCrackTarget && state.scratchMode) {
                d.mode = 'penetrating';
                d.vx = state.stressTest ? -130 : -88;
                d.vy = (Math.random() - 0.5) * 14;
                d.r = Math.max(2.3, d.r * 0.88);
                addRipple(d.x, d.y, '#7e2d2d', 12);
              } else {
                d.mode = 'beading';
                d.vx = 0;
                d.vy = 22 + Math.random() * (state.stressTest ? 56 : 28);
                addSplash(d.x + 2, d.y, 1, state.stressTest ? 3 : 1, '#5eaed0');
              }
            }
          } else if (d.mode === 'beading') {
            d.x = sealerFaceX + 1.5;
            d.vy += 42 * dt;
            d.y += d.vy * dt;
            if (d.y > sealer.y + sealer.h - 4) d.alpha -= dt * 3.5;
          } else if (d.mode === 'penetrating') {
            d.x += d.vx * dt;
            d.y += d.vy * dt + Math.sin(d.life * 20) * 0.35;

            if (d.x <= membraneFaceX + 1) {
              d.x = membraneFaceX + 1.5;
              d.mode = 'deflected';
              d.vx = 20 + Math.random() * 14;
              d.vy = 32 + Math.random() * (state.stressTest ? 54 : 30);
              state.blockedCount += 1;
              blockedCounter.textContent = 'Membrane Blocks: ' + state.blockedCount;
              addRipple(membraneFaceX, d.y, '#49a33d', state.stressTest ? 24 : 18);
              addSplash(membraneFaceX + 2, d.y, 1, state.stressTest ? 4 : 2, '#49a33d');
            }
          } else if (d.mode === 'deflected') {
            d.x = membraneFaceX + 2.2;
            d.vy += 65 * dt;
            d.y += d.vy * dt;
            d.alpha -= dt * 0.85;
            if (d.y > membrane.y + membrane.h - 4) d.alpha -= dt * 4;
          }

          if (d.alpha <= 0.03 || d.life > d.maxLife || d.y > canvasHeight + 20) {
            droplets.splice(i, 1);
          }
        }

        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.r += dt * 42;
          rp.alpha = Math.max(0, 1 - rp.r / rp.maxR);
          if (rp.r >= rp.maxR) ripples.splice(i, 1);
        }

        for (let i = splashes.length - 1; i >= 0; i--) {
          const s = splashes[i];
          s.life += dt;
          s.vy += 240 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.alpha = Math.max(0, 1 - s.life / s.maxLife);
          if (s.life >= s.maxLife) splashes.splice(i, 1);
        }
      }

      function drawLayerTexture(g) {
        const { x, y, w, h } = g;
        const id = g.layer.id;
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, w, h);
        ctx.clip();

        if (id === 'framing') {
          ctx.fillStyle = '#5c4b3b';
          ctx.fillRect(x, y, w, h);
          const studW = Math.max(10, w * 0.34);
          ctx.fillStyle = '#c29b72';
          ctx.fillRect(x + 2, y, studW, h);
          ctx.fillRect(x + w - studW - 2, y, studW, h);
          ctx.strokeStyle = 'rgba(84, 58, 34, 0.28)';
          ctx.lineWidth = 1;
          for (let gx = 4; gx < w; gx += 6) {
            ctx.beginPath();
            ctx.moveTo(x + gx, y);
            ctx.bezierCurveTo(x + gx + 1.5, y + h * 0.33, x + gx - 1.5, y + h * 0.66, x + gx, y + h);
            ctx.stroke();
          }
          ctx.fillStyle = 'rgba(26, 35, 50, 0.22)';
          ctx.fillRect(x + studW + 2, y + h * 0.34, Math.max(0, w - studW * 2 - 4), 10);
          ctx.fillRect(x + studW + 2, y + h * 0.68, Math.max(0, w - studW * 2 - 4), 10);
        } else if (id === 'substrate') {
          ctx.fillStyle = 'rgba(55, 62, 66, 0.14)';
          for (let sy = 8; sy < h; sy += 13) {
            for (let sx = 4; sx < w; sx += 9) {
              const jitter = ((sx * 7 + sy * 13) % 5);
              ctx.fillRect(x + sx + jitter * 0.6, y + sy, 2, 2);
            }
          }
          [0.18, 0.5, 0.82].forEach((r) => {
            ctx.fillStyle = 'rgba(26, 35, 50, 0.35)';
            ctx.beginPath();
            ctx.arc(x + w * 0.52, y + h * r, 2.2, 0, Math.PI * 2);
            ctx.fill();
          });
        } else if (id === 'primer-tape') {
          ctx.strokeStyle = 'rgba(90, 90, 54, 0.42)';
          ctx.lineWidth = 0.85;
          const step = 5.5;
          for (let sy = 0; sy < h; sy += step) {
            ctx.beginPath();
            ctx.moveTo(x, y + sy);
            ctx.lineTo(x + w, y + sy);
            ctx.stroke();
          }
          for (let sx = 0; sx < w; sx += step) {
            ctx.beginPath();
            ctx.moveTo(x + sx, y);
            ctx.lineTo(x + sx, y + h);
            ctx.stroke();
          }
          ctx.fillStyle = 'rgba(90, 90, 54, 0.25)';
          ctx.fillRect(x, y + h * 0.36, w, h * 0.28);
        } else if (id === 'membrane') {
          const grad = ctx.createLinearGradient(x, y, x + w, y + h);
          grad.addColorStop(0, '#57b849');
          grad.addColorStop(0.5, '#49a33d');
          grad.addColorStop(1, '#347d2a');
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, w, h);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
          ctx.fillRect(x + w * 0.18, y, Math.max(2, w * 0.16), h);
          if (state.scratchMode && state.playing) {
            const pulse = 0.18 + 0.16 * Math.sin(state.elapsed * 5);
            ctx.fillStyle = 'rgba(255, 255, 255, ' + pulse.toFixed(3) + ')';
            ctx.fillRect(x + w - 4, y, 4, h);
          }
        } else if (id === 'base-mc') {
          ctx.strokeStyle = 'rgba(26, 35, 50, 0.15)';
          ctx.lineWidth = 0.7;
          for (let sy = 4; sy < h; sy += 7) {
            ctx.beginPath();
            ctx.moveTo(x, y + sy);
            ctx.lineTo(x + w, y + sy);
            ctx.stroke();
          }
          for (let sx = 4; sx < w; sx += 7) {
            ctx.beginPath();
            ctx.moveTo(x + sx, y);
            ctx.lineTo(x + sx, y + h);
            ctx.stroke();
          }
        } else if (id === 'finish-mc') {
          ctx.strokeStyle = 'rgba(130, 121, 107, 0.22)';
          ctx.lineWidth = 1.6;
          for (let i = 0; i < 8; i++) {
            const sy = y + 18 + i * (h / 8.5);
            ctx.beginPath();
            ctx.moveTo(x - 2, sy);
            ctx.quadraticCurveTo(x + w * 0.5, sy - 6 + (i % 2) * 10, x + w + 2, sy + 2);
            ctx.stroke();
          }
        } else if (id === 'sealer') {
          const grad = ctx.createLinearGradient(x, y, x + w, y);
          grad.addColorStop(0, 'rgba(148, 198, 219, 0.65)');
          grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.72)');
          grad.addColorStop(1, 'rgba(92, 148, 173, 0.85)');
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, w, h);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
          ctx.fillRect(x + w * 0.25, y + 8, Math.max(1.5, w * 0.22), h - 16);
        }
        ctx.restore();
      }

      function roundRect(c, x, y, w, h, r) {
        c.beginPath();
        c.moveTo(x + r, y);
        c.lineTo(x + w - r, y);
        c.quadraticCurveTo(x + w, y, x + w, y + r);
        c.lineTo(x + w, y + h - r);
        c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        c.lineTo(x + r, y + h);
        c.quadraticCurveTo(x, y + h, x, y + h - r);
        c.lineTo(x, y + r);
        c.quadraticCurveTo(x, y, x + r, y);
        c.closePath();
      }

      function drawLayerSlice(g) {
        const { x, y, w, h, skewX, skewY, layer, idx } = g;
        const isSelected = idx === state.selectedIndex;
        const isHover = idx === state.hoverIndex;

        ctx.save();
        ctx.fillStyle = layer.isHero && isSelected ? 'rgba(73, 163, 61, 0.22)' : 'rgba(26, 35, 50, 0.08)';
        ctx.beginPath();
        ctx.moveTo(x + 2, y + h + 8);
        ctx.lineTo(x + w + 4, y + h + 8);
        ctx.lineTo(x + w + skewX * 0.72, y + h + skewY * 0.25 + 6);
        ctx.lineTo(x + skewX * 0.72, y + h + skewY * 0.25 + 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + skewX, y + skewY);
        ctx.lineTo(x + w + skewX, y + skewY);
        ctx.lineTo(x + w, y);
        ctx.closePath();
        ctx.fillStyle = layer.topColor;
        ctx.fill();
        ctx.strokeStyle = isSelected ? (layer.isHero ? '#22591b' : '#1a2332') : 'rgba(26, 35, 50, 0.26)';
        ctx.lineWidth = isSelected ? 1.8 : 0.9;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x + w, y);
        ctx.lineTo(x + w + skewX, y + skewY);
        ctx.lineTo(x + w + skewX, y + h + skewY);
        ctx.lineTo(x + w, y + h);
        ctx.closePath();
        ctx.fillStyle = layer.sideColor;
        ctx.fill();
        ctx.strokeStyle = isSelected ? (layer.isHero ? '#22591b' : '#1a2332') : 'rgba(26, 35, 50, 0.26)';
        ctx.lineWidth = isSelected ? 1.8 : 0.9;
        ctx.stroke();

        ctx.fillStyle = layer.color;
        ctx.fillRect(x, y, w, h);
        drawLayerTexture(g);

        ctx.strokeStyle = isSelected ? (layer.isHero ? '#22591b' : '#1a2332') : (isHover ? '#1a2332' : 'rgba(26, 35, 50, 0.34)');
        ctx.lineWidth = isSelected ? 2.2 : (isHover ? 1.5 : 0.95);
        ctx.strokeRect(x, y, w, h);

        if (layer.isHero) {
          ctx.save();
          ctx.strokeStyle = 'rgba(73, 163, 61, 0.55)';
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(x + w * 0.5, y + skewY - 2);
          ctx.lineTo(x + w * 0.5, y + skewY - 20);
          ctx.stroke();
          ctx.setLineDash([]);

          const pillW = 86;
          const pillH = 19;
          const px = x + w * 0.5 - pillW / 2;
          const py = y + skewY - 38;
          ctx.fillStyle = '#2e7226';
          roundRect(ctx, px, py, pillW, pillH, 3);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 9.5px "Open Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('HERO BARRIER', x + w * 0.5, py + pillH * 0.5 + 0.5);
          ctx.restore();
        }

        const labelX = x + w * 0.5;
        const labelY = y + h + 22;
        ctx.save();
        ctx.fillStyle = isSelected ? (layer.isHero ? '#2e7226' : '#1a2332') : 'rgba(26, 35, 50, 0.08)';
        roundRect(ctx, labelX - 11, labelY - 9, 22, 18, 3);
        ctx.fill();
        ctx.fillStyle = isSelected ? '#ffffff' : '#1a2332';
        ctx.font = '700 10px "Open Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(layer.num, labelX, labelY + 0.5);
        ctx.restore();
      }

      function drawHairlineScratch() {
        if (!state.scratchMode || !layerGeoms.length) return;
        const membrane = layerGeoms[3];
        const sealer = layerGeoms[6];
        const crackY = sealer.y + sealer.h * 0.43;
        const startX = sealer.rightX + sealer.skewX * 0.42;
        const endX = membrane.rightX + membrane.skewX * 0.36;

        ctx.save();
        const dampGrad = ctx.createLinearGradient(endX, crackY, startX, crackY);
        dampGrad.addColorStop(0, 'rgba(47, 127, 163, 0.36)');
        dampGrad.addColorStop(0.5, 'rgba(126, 45, 45, 0.24)');
        dampGrad.addColorStop(1, 'rgba(126, 45, 45, 0.35)');
        ctx.fillStyle = dampGrad;
        ctx.fillRect(endX, crackY - 12, startX - endX, 24);

        ctx.strokeStyle = '#7e2d2d';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(startX, crackY - 2);
        const segs = 7;
        for (let i = 1; i <= segs; i++) {
          const t = i / segs;
          ctx.lineTo(startX + (endX - startX) * t, crackY + (i === segs ? 0 : (i % 2 === 0 ? -5.5 : 5.5)));
        }
        ctx.stroke();

        ctx.strokeStyle = '#49a33d';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(endX, crackY - 20);
        ctx.lineTo(endX, crackY + 20);
        ctx.stroke();

        const badgeX = (startX + endX) * 0.5;
        const badgeY = crackY - 24;
        const txt = 'HAIRLINE FISSURE';
        ctx.font = '700 8.5px "Open Sans", sans-serif';
        const bw = ctx.measureText(txt).width + 12;
        ctx.fillStyle = '#7e2d2d';
        roundRect(ctx, badgeX - bw / 2, badgeY - 8, bw, 16, 3);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(txt, badgeX, badgeY + 0.5);
        ctx.restore();
      }

      function drawShowerNozzle() {
        if (!layerGeoms.length) return;
        const sealer = layerGeoms[6];
        const nx = Math.min(canvasWidth - 18, sealer.rightX + sealer.skewX + (canvasWidth < 520 ? 50 : 84));
        const ny = sealer.y + 38;

        ctx.save();
        ctx.fillStyle = '#1a2332';
        ctx.beginPath();
        ctx.moveTo(nx, ny - 14);
        ctx.lineTo(nx + 12, ny - 10);
        ctx.lineTo(nx + 12, ny + 48);
        ctx.lineTo(nx, ny + 44);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = state.stressTest ? 'rgba(47, 127, 163, 0.42)' : 'rgba(47, 127, 163, 0.22)';
        ctx.lineWidth = state.stressTest ? 1.6 : 1;
        ctx.setLineDash([4, 5]);
        for (let i = 0; i < 4; i++) {
          const sy = ny - 4 + i * 15;
          ctx.beginPath();
          ctx.moveTo(nx - 2, sy);
          ctx.lineTo(sealer.rightX + sealer.skewX * 0.5, sy + 18 + i * 18);
          ctx.stroke();
        }
        ctx.setLineDash([]);

        ctx.fillStyle = '#4a5568';
        ctx.font = '700 9.5px "Open Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(state.stressTest ? 'HIGH FLOW' : 'SHOWER', nx - 2, ny - 22);
        ctx.restore();
      }

      function drawBackdrop() {
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.save();
        ctx.strokeStyle = 'rgba(26, 35, 50, 0.04)';
        ctx.lineWidth = 1;
        for (let gx = 0; gx < canvasWidth; gx += 28) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, canvasHeight);
          ctx.stroke();
        }
        for (let gy = 0; gy < canvasHeight; gy += 28) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(canvasWidth, gy);
          ctx.stroke();
        }

        if (layerGeoms.length) {
          const sealer = layerGeoms[6];
          const wx = sealer.rightX + sealer.skewX * 0.45;
          const wetGrad = ctx.createLinearGradient(wx, 0, canvasWidth, 0);
          wetGrad.addColorStop(0, 'rgba(47, 127, 163, 0.07)');
          wetGrad.addColorStop(1, 'rgba(47, 127, 163, 0.02)');
          ctx.fillStyle = wetGrad;
          ctx.fillRect(wx, 0, canvasWidth - wx, canvasHeight);
        }
        ctx.restore();
      }

      function drawParticles() {
        ripples.forEach((rp) => {
          ctx.save();
          ctx.strokeStyle = rp.color;
          ctx.globalAlpha = rp.alpha * 0.78;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        });

        splashes.forEach((s) => {
          ctx.save();
          ctx.fillStyle = s.color;
          ctx.globalAlpha = s.alpha;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        droplets.forEach((d) => {
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, d.alpha));
          ctx.fillStyle = d.mode === 'penetrating' ? '#7e2d2d' : (d.mode === 'deflected' ? '#49a33d' : '#2f7fa3');
          ctx.beginPath();
          if (d.mode === 'beading' || d.mode === 'deflected') {
            ctx.ellipse(d.x, d.y, d.r * 0.85, d.r * 1.25, 0, 0, Math.PI * 2);
          } else {
            ctx.ellipse(d.x, d.y, d.r * 1.35, d.r * 0.8, 0, 0, Math.PI * 2);
          }
          ctx.fill();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
          ctx.beginPath();
          ctx.arc(d.x - d.r * 0.25, d.y - d.r * 0.25, d.r * 0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      const figRoot = document.getElementById('interactive-diagram');
      function isMobileLite() {
        return !!(figRoot && figRoot.dataset.mobileLite === 'true' && window.innerWidth <= 768);
      }

      let rafStarted = false;
      function render(now) {
        if (isMobileLite() || document.hidden) {
          state.lastTime = 0;
          rafStarted = false;
          return;
        }
        if (!state.lastTime) state.lastTime = now;
        const dt = Math.min(0.05, (now - state.lastTime) / 1000);
        state.lastTime = now;

        updateSimulation(dt);
        drawBackdrop();
        for (let i = 0; i < layerGeoms.length; i++) drawLayerSlice(layerGeoms[i]);
        drawHairlineScratch();
        drawShowerNozzle();
        drawParticles();
        requestAnimationFrame(render);
      }

      function ensureCanvasLoop() {
        if (!rafStarted && !isMobileLite()) {
          rafStarted = true;
          resizeCanvas();
          requestAnimationFrame(render);
        }
      }

      buildLayerPills();
      selectLayer(state.selectedIndex);
      updateStatusUI();

      for (let i = 0; i < 8; i++) {
        spawnDroplet();
        const last = droplets[droplets.length - 1];
        if (last) {
          last.x -= i * 9;
          last.y += i * 4;
        }
      }

      window.addEventListener('resize', () => {
        if (!isMobileLite()) {
          resizeCanvas();
          ensureCanvasLoop();
        }
      });
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) ensureCanvasLoop();
      });
      ensureCanvasLoop();
    })();
