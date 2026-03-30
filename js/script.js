// Cursor glow
  const glow = document.getElementById('cursorGlow');
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });

  // Fade-up scroll
  const fadeEls = document.querySelectorAll('.fade-up');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if(e.isIntersecting){
        setTimeout(() => e.target.classList.add('visible'), i * 70);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  fadeEls.forEach(el => obs.observe(el));

  // Counter
  function runCounter(el) {
    const target = parseInt(el.dataset.target);
    const suffix = el.textContent.replace(/\d/g,'').trim();
    let cur = 0;
    const step = Math.ceil(target / 55);
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = cur + suffix;
      if(cur >= target) clearInterval(t);
    }, 28);
  }
  const cObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ runCounter(e.target); cObs.unobserve(e.target); } });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(el => cObs.observe(el));

  // Back to top
  window.addEventListener('scroll', () => {
    document.getElementById('backTop').classList.toggle('show', window.scrollY > 400);
  });

  // Portfolio filter
  document.querySelectorAll('.pf-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.pf-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });