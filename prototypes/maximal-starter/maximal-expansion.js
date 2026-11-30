(() => {
  const field = document.querySelector('.deep-signal');
  if (!field) return;
  const slider = field.querySelector('#signal-intensity');
  const value = field.querySelector('#signal-intensity-value');
  const title = field.querySelector('#map-caption-title');
  const copy = field.querySelector('#map-caption-copy');
  const index = field.querySelector('#map-caption-index');
  const canvas = field.querySelector('#alien-globe');
  const context = canvas.getContext('2d');
  const pulseButton = field.querySelector('#signal-pulse');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const secretOpen = document.querySelector('#secret-vault-open');
  const secretDialog = document.querySelector('#secret-vault');
  const secretList = document.querySelector('#secret-vault-list');
  const secretProgress = document.querySelector('#secret-vault-progress');
  const secretClose = document.querySelector('#secret-vault-close');
  const points = [];
  const totalPoints = 1200;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const phraseStarts = ['the moon kept','a blue receiver','the silent ocean','one lost satellite','a sleeping mountain','the farthest garden','an unmade horizon','the archive remembers','a small machine','the last signal','a cold star','the velvet storm','the hidden frequency','the glass desert','a patient planet','the violet current','an ancient cloud','the drifting city','the quiet engine','the impossible shore'];
  const phraseEnds = ['a secret name','the shape of rain','a map of nowhere','an unfinished song','the color of distance','a door left open','an ocean under glass','the warmth of static','a room without walls','the sound of blue','a second gravity','a garden of echoes','a light beneath sleep','a sky folded inward','the first arrival'];
  const secrets = phraseStarts.flatMap((start, a) => phraseEnds.map((end, b) => ({ id: a * phraseEnds.length + b, title: `${start} ${end}`, body: `signal ${String(a * phraseEnds.length + b + 1).padStart(3, '0')} / discovered by wandering beyond the expected path.`, category: ['orbit','terrain','transmission','memory','weather'][a % 5] })));
  const storageKey = 'maximal-signal-discoveries-v1';
  let discovered = new Set();
  try { discovered = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]').filter(id => Number.isInteger(id) && id >= 0 && id < secrets.length)); } catch {}
  let selected = -1;
  let rotation = 0;
  let tilt = 0;
  let frame = 0;
  let pulseTimer;
  let clickCount = 0;
  let tapTimer;
  let keyTrail = '';

  for (let i = 0; i < totalPoints; i++) {
    const y = 1 - (i / (totalPoints - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const angle = goldenAngle * i;
    const noise = Math.sin(i * 12.9898) * 0.5 + 0.5;
    points.push({ x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius, altitude: noise, id: i });
  }

  function updateVault() {
    secretOpen.textContent = `open signal vault · ${String(discovered.size).padStart(3, '0')}/300`;
    secretProgress.textContent = `${discovered.size} / 300 signals recovered`;
    secretList.replaceChildren(...[...discovered].sort((a, b) => a - b).map(id => {
      const item = secrets[id];
      const row = document.createElement('li');
      const category = document.createElement('span');
      category.textContent = `${item.category} / `;
      row.append(category, document.createTextNode(item.title));
      return row;
    }));
  }

  function revealSecret(seed) {
    const available = secrets.filter(item => !discovered.has(item.id));
    if (!available.length) return;
    const item = available[Math.abs(seed) % available.length];
    discovered.add(item.id);
    try { localStorage.setItem(storageKey, JSON.stringify([...discovered])); } catch {}
    updateVault();
    index.textContent = `secret ${String(item.id + 1).padStart(3, '0')} / ${item.category} signal found`;
    title.textContent = item.title;
    copy.textContent = item.body;
  }

  function resize() {
    const box = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(box.width * dpr));
    canvas.height = Math.max(1, Math.round(box.height * dpr));
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    context.clearRect(0, 0, width, height);
    const cx = width * .5, cy = height * .48;
    const radius = Math.min(width * .32, height * .43, 210);
    const angle = rotation + (reducedMotion.matches ? 0 : performance.now() * .000035);
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const ca = Math.cos(angle), sa = Math.sin(angle);
    const glow = context.createRadialGradient(cx - radius * .34, cy - radius * .4, radius * .05, cx, cy, radius * 1.24);
    glow.addColorStop(0, '#9defff'); glow.addColorStop(.28, '#387fba'); glow.addColorStop(.72, '#18204f'); glow.addColorStop(1, 'rgba(5,12,34,0)');
    context.fillStyle = glow; context.beginPath(); context.arc(cx, cy, radius * 1.23, 0, Math.PI * 2); context.fill();
    context.save(); context.beginPath(); context.ellipse(cx, cy, radius, radius * .73, 0, 0, Math.PI * 2); context.clip();
    const projected = [];
    for (const point of points) {
      const x1 = point.x * ca - point.z * sa;
      const z1 = point.x * sa + point.z * ca;
      const y1 = point.y * ct - z1 * st;
      const z2 = point.y * st + z1 * ct;
      if (z2 < -.12) continue;
      const px = cx + x1 * radius;
      const py = cy + y1 * radius * .73;
      projected.push({ px, py, z2, point });
    }
    for (let i = 0; i < 9; i++) {
      const band = (i - 4) * .17;
      context.beginPath(); context.ellipse(cx, cy + band * radius, radius * Math.sqrt(1 - band * band), radius * .055, .05 * Math.sin(i), 0, Math.PI * 2);
      context.strokeStyle = `rgba(130,226,240,${.06 + (i % 3) * .025})`; context.lineWidth = 1; context.stroke();
    }
    for (const item of projected) {
      const p = item.point;
      const size = .65 + p.altitude * 1.6 + item.z2 * .7;
      const active = selected === p.id;
      context.beginPath(); context.arc(item.px, item.py, active ? size * 3 : size, 0, Math.PI * 2);
      context.fillStyle = active ? '#ffffff' : p.altitude > .78 ? '#d5b9ff' : p.altitude > .45 ? '#84f4ee' : `rgba(103,190,255,${.28 + item.z2 * .65})`;
      context.shadowBlur = active ? 18 : (p.altitude > .8 ? 7 : 0); context.shadowColor = '#9cfaff'; context.fill(); context.shadowBlur = 0;
    }
    context.restore();
    context.beginPath(); context.ellipse(cx, cy, radius * 1.03, radius * .75, 0, Math.PI * 1.04, Math.PI * 1.96); context.strokeStyle = 'rgba(174,235,255,.62)'; context.lineWidth = 1.2; context.shadowBlur = 16; context.shadowColor = '#58dfff'; context.stroke(); context.shadowBlur = 0;
    context.beginPath(); context.ellipse(cx, cy, radius * 1.08, radius * .79, -.08, Math.PI * 1.05, Math.PI * 1.95); context.strokeStyle = 'rgba(166,154,255,.3)'; context.stroke();
    context.fillStyle = 'rgba(194,226,255,.68)'; context.font = '9px monospace'; context.fillText(`${points.length.toLocaleString()} LOCI / SECTOR ${String(Math.floor((angle * 180 / Math.PI + 360) % 360)).padStart(3, '0')}`, 18, height - 19);
    if (!reducedMotion.matches) frame = requestAnimationFrame(draw);
  }

  function selectPoint(id) {
    selected = (id + points.length) % points.length;
    const item = points[selected];
    const start = phraseStarts[selected % phraseStarts.length];
    const end = phraseEnds[Math.floor(selected / phraseStarts.length) % phraseEnds.length];
    title.textContent = `${start} ${end}`;
    copy.textContent = `locus ${String(selected + 1).padStart(4, '0')} / a discovered coordinate on the uncharted hemisphere.`;
    index.textContent = `coordinate ${String(selected + 1).padStart(4, '0')} / ${Math.round(item.altitude * 100)}% signal density`;
    field.style.setProperty('--ds-glow', String(Math.min(100, Number(slider.value) + 10)));
    if (selected % 17 === 0) revealSecret(selected);
    if (reducedMotion.matches) draw();
  }

  function chooseAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left, y = clientY - rect.top;
    const cx = rect.width * .5, cy = rect.height * .48;
    const r = Math.min(rect.width * .32, rect.height * .43, 210);
    if (((x - cx) / r) ** 2 + ((y - cy) / (r * .73)) ** 2 > 1) return;
    let nearest = 0, best = Infinity;
    for (const p of points) { const d = Math.abs(p.x * Math.cos(rotation) - p.z * Math.sin(rotation) - (x - cx) / r) + Math.abs(p.y - (y - cy) / (r * .73)); if (d < best) { best = d; nearest = p.id; } }
    selectPoint(nearest);
  }

  slider.addEventListener('input', () => { value.value = `${slider.value}%`; field.style.setProperty('--ds-glow', slider.value); });
  canvas.addEventListener('pointerdown', event => { chooseAt(event.clientX, event.clientY); canvas.setPointerCapture?.(event.pointerId); });
  canvas.addEventListener('pointermove', event => { if (event.buttons && !reducedMotion.matches) { rotation += event.movementX * .004; tilt = Math.max(-.7, Math.min(.7, tilt + event.movementY * .003)); } });
  canvas.addEventListener('keydown', event => { const moves = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, PageDown: 25, PageUp: -25 }; if (event.key in moves) { event.preventDefault(); selectPoint((selected < 0 ? 0 : selected) + moves[event.key]); } else if (event.key === 'Enter' && selected >= 0) revealSecret(selected); });
  pulseButton.addEventListener('click', () => { field.classList.remove('is-pulsing'); clearTimeout(pulseTimer); requestAnimationFrame(() => field.classList.add('is-pulsing')); index.textContent = 'pulse sent / field responding'; revealSecret((Date.now() >>> 5) % secrets.length); pulseTimer = setTimeout(() => field.classList.remove('is-pulsing'), 1500); });
  secretOpen.addEventListener('click', () => secretDialog.showModal()); secretClose.addEventListener('click', () => secretDialog.close());
  secretDialog.addEventListener('click', event => { if (event.target === secretDialog) secretDialog.close(); });
  document.addEventListener('keydown', event => { if (event.target.matches('input,textarea,select,button,canvas')) return; keyTrail = (keyTrail + event.key.toLowerCase()).slice(-5); if (keyTrail === 'stank') revealSecret(Date.now() % secrets.length); });
  document.addEventListener('pointerdown', () => { clickCount++; clearTimeout(tapTimer); tapTimer = setTimeout(() => { clickCount = 0; }, 1200); if (clickCount >= 5) { revealSecret(clickCount * 61 + Date.now() % secrets.length); clickCount = 0; } }, { passive: true });
  const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting && !reducedMotion.matches) { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); } else if (!entry.isIntersecting) cancelAnimationFrame(frame); }, { threshold: .05 });
  observer.observe(canvas); new ResizeObserver(resize).observe(canvas); updateVault(); resize();
})();
