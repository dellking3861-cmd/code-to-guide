/* =================================================================
   From Code to Live — Interactive behaviors
   - Reading progress bar
   - Smooth-scroll active step highlighting
   - Copy buttons for code blocks
   - Back-to-top button
   - Lazy image fade-in
   ================================================================= */

(function () {
  'use strict';

  /* ---------- Reading progress bar ---------- */
  const progressFill = document.getElementById('progressFill');
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressFill) progressFill.style.width = pct + '%';
  }

  /* ---------- Active step + in-view highlight ---------- */
  const steps = document.querySelectorAll('.step');
  const tocLinks = document.querySelectorAll('#toc-list a');
  const stepObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          const id = entry.target.id;
          tocLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === '#' + id;
            link.style.fontWeight = isActive ? '700' : '';
            link.style.color = isActive ? 'var(--accent-2)' : '';
          });
        }
      });
    },
    { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
  );
  steps.forEach((step) => stepObserver.observe(step));

  /* ---------- Back-to-top button ---------- */
  const backToTop = document.getElementById('backToTop');
  function toggleBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 600) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');
  }
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Copy buttons ---------- */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyTarget;
      const target = document.getElementById(targetId);
      if (!target) return;

      const text = target.innerText;
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch (e) {
        // Fallback for older browsers / file://
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
        document.body.removeChild(ta);
      }

      const labelEl = btn.querySelector('.copy-label');
      const originalText = labelEl ? labelEl.textContent : 'Copy';
      if (ok) {
        btn.classList.add('copied');
        if (labelEl) labelEl.textContent = 'Copied!';
        setTimeout(() => {
          btn.classList.remove('copied');
          if (labelEl) labelEl.textContent = originalText;
        }, 1800);
      } else {
        if (labelEl) labelEl.textContent = 'Press Ctrl+C';
        setTimeout(() => {
          if (labelEl) labelEl.textContent = originalText;
        }, 1800);
      }
    });
  });

  /* ---------- Lazy image fade-in ---------- */
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach((img) => {
    if (img.complete) {
      img.style.opacity = '1';
      return;
    }
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.4s ease-in';
    img.addEventListener('load', () => { img.style.opacity = '1'; });
    img.addEventListener('error', () => { img.style.opacity = '1'; });
  });

  /* ---------- Init on scroll/resize ---------- */
  function onScroll() {
    updateProgress();
    toggleBackToTop();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Keyboard: "/" jumps to top, "End" jumps to bottom ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea')) return;
    if (e.key === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
})();
