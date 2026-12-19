(() => {
  const hero = document.querySelector('.christmas-home .hero-carousel');
  const invitation = document.querySelector('[data-christmas-invitation]');
  const trigger = invitation?.querySelector('[data-christmas-toggle]');
  const dialog = document.querySelector('[data-christmas-dialog]');
  const scene = dialog?.querySelector('[data-christmas-scene]');
  const lights = [...(dialog?.querySelectorAll('[data-christmas-light]') || [])];
  const progress = dialog?.querySelector('[data-christmas-progress]');
  const progressMarks = [...(dialog?.querySelectorAll('.christmas-experience-progress i') || [])];
  const instructions = dialog?.querySelector('[data-christmas-instructions]');
  const finale = dialog?.querySelector('[data-christmas-finale]');
  if (!hero || !trigger || !dialog || !scene || lights.length !== 3) return;

  // 2 January 2027, 00:00 Asia/Kolkata.
  const endTime = Date.parse('2027-01-01T18:30:00Z');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const openingInstruction = instructions.textContent;
  const wishes = {
    1: 'For warmth around every table.',
    2: 'For wonder in the everyday.',
    3: 'For the joy of being together.'
  };
  let retired = false;

  const deactivate = () => {
    retired = true;
    if (dialog.open) dialog.close();
    hero.classList.remove('is-illuminated');
    hero.querySelector('.christmas-hero-decor')?.remove();
    hero.querySelector('.christmas-hero-greeting')?.remove();
    invitation.remove();
    dialog.remove();
    document.body.classList.remove('christmas-home', 'christmas-dialog-open');
  };

  if (Date.now() >= endTime) {
    deactivate();
    return;
  }

  const updateProgress = () => {
    const count = lights.filter(light => light.getAttribute('aria-pressed') === 'true').length;
    progress.textContent = count === 3 ? 'The festive table is aglow' : `${count} of 3 lights kindled`;
    progressMarks.forEach((mark, index) => mark.classList.toggle('is-lit', index < count));
    const complete = count === 3;
    scene.classList.toggle('is-complete', complete);
    finale.hidden = !complete;
    instructions.hidden = complete;
  };

  const createSpark = light => {
    if (reducedMotion) return;
    const sceneBounds = scene.getBoundingClientRect();
    const lightBounds = light.getBoundingClientRect();
    const x = lightBounds.left + lightBounds.width / 2 - sceneBounds.left;
    const y = lightBounds.top + lightBounds.height / 2 - sceneBounds.top;

    for (let index = 0; index < 8; index += 1) {
      const particle = document.createElement('span');
      particle.className = 'christmas-particle';
      const angle = (index / 8) * Math.PI * 2;
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.setProperty('--spark-x', `${Math.cos(angle) * (32 + index % 3 * 10)}px`);
      particle.style.setProperty('--spark-y', `${Math.sin(angle) * (32 + index % 3 * 10)}px`);
      scene.append(particle);
      window.setTimeout(() => particle.remove(), 850);
    }
  };

  lights.forEach(light => light.addEventListener('click', () => {
    if (light.getAttribute('aria-pressed') === 'true') return;
    light.setAttribute('aria-pressed', 'true');
    scene.classList.add(`is-lit-${light.dataset.christmasLight}`);
    instructions.textContent = wishes[light.dataset.christmasLight];
    createSpark(light);
    updateProgress();
  }));

  const openDialog = () => {
    if (retired || dialog.open || Date.now() >= endTime) return;
    invitation.hidden = true;
    dialog.showModal();
    document.body.classList.add('christmas-dialog-open');
    hero.classList.add('is-illuminated');
    dialog.querySelector('[data-christmas-close]').focus();
  };

  trigger.addEventListener('click', openDialog);

  dialog.querySelector('[data-christmas-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('christmas-dialog-open');
    hero.classList.remove('is-illuminated');
    if (retired || !invitation.isConnected) return;
    invitation.hidden = false;
    trigger.focus({ preventScroll: true });
  });

  dialog.querySelector('[data-christmas-reset]').addEventListener('click', () => {
    lights.forEach(light => light.setAttribute('aria-pressed', 'false'));
    scene.classList.remove('is-lit-1', 'is-lit-2', 'is-lit-3', 'is-complete');
    instructions.textContent = openingInstruction;
    updateProgress();
    lights[0].focus();
  });

  scene.addEventListener('pointermove', event => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const bounds = scene.getBoundingClientRect();
    scene.style.setProperty('--glow-x', `${(event.clientX - bounds.left) / bounds.width * 100}%`);
    scene.style.setProperty('--glow-y', `${(event.clientY - bounds.top) / bounds.height * 100}%`);
  });

  updateProgress();
  const scheduleOpening = () => window.setTimeout(openDialog, 450);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleOpening, { once: true });
  else scheduleOpening();
  window.setTimeout(deactivate, endTime - Date.now());
})();
