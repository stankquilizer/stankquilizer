(() => {
  const field = document.querySelector('.deep-signal');
  if (!field) return;

  const slider = field.querySelector('#signal-intensity');
  const value = field.querySelector('#signal-intensity-value');
  const nodes = [...field.querySelectorAll('.map-node')];
  const title = field.querySelector('#map-caption-title');
  const copy = field.querySelector('#map-caption-copy');
  const index = field.querySelector('#map-caption-index');
  const pulseButton = field.querySelector('#signal-pulse');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pulseTimer;

  slider.addEventListener('input', () => {
    value.value = `${slider.value}%`;
    field.style.setProperty('--ds-glow', slider.value);
  });

  nodes.forEach((node, position) => node.addEventListener('click', () => {
    title.textContent = node.dataset.title;
    copy.textContent = node.dataset.copy;
    index.textContent = `fragment 0${position + 1} / coordinates acquired`;
    field.style.setProperty('--ds-glow', String(Math.min(100, Number(slider.value) + 10)));
  }));

  pulseButton.addEventListener('click', () => {
    field.classList.remove('is-pulsing');
    window.clearTimeout(pulseTimer);
    if (reducedMotion.matches) {
      index.textContent = 'pulse sent / reduced motion';
      return;
    }
    requestAnimationFrame(() => field.classList.add('is-pulsing'));
    index.textContent = 'pulse sent / field responding';
    pulseTimer = window.setTimeout(() => field.classList.remove('is-pulsing'), 1500);
  });

  const observer = new IntersectionObserver(([entry]) => {
    field.classList.toggle('is-distant', !entry.isIntersecting);
  }, { threshold: 0.05 });
  observer.observe(field);
})();
