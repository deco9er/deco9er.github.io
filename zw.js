(function () {
  'use strict';

  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const reduceMotion = motionPreference.matches;
  const threads = document.querySelector('.zw-threads');
  const root = document.documentElement;

  if (root.classList.contains('zw-intro-on')) {
    const intro = document.querySelector('.zw-intro');
    const skip = intro.querySelector('button');
    const content = document.querySelectorAll('.zw-nav, main, .zw-foot');
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const timeout = setTimeout(finishIntro, 2000);

    content.forEach((element) => { element.inert = true; });
    intro.addEventListener('animationend', (event) => {
      if (event.target === intro) finishIntro();
    }, options);
    skip.addEventListener('click', finishIntro, options);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') finishIntro();
    }, options);
    motionPreference.addEventListener('change', finishIntro, options);
    if (reduceMotion) finishIntro();

    function finishIntro() {
      const skipHadFocus = document.activeElement === skip;
      clearTimeout(timeout);
      listeners.abort();
      root.classList.remove('zw-intro-on');
      content.forEach((element) => { element.inert = false; });
      if (skipHadFocus) document.querySelector('.zw-logo').focus();
      try { sessionStorage.setItem('deco9er-intro', '1'); } catch {}
    }
  }

  if (window.zwThreads) {
    window.zwThreads(threads, {
      color: [0.82, 0.9, 1],
      accentColor: [0.55, 0.48, 1],
      amplitude: 1.4,
      distance: 0.25,
      lineCount: 70,
      thickness: 0.5,
      brightness: 1.1,
      enableMouseInteraction: !reduceMotion,
      paused: reduceMotion
    });
  }

  if (!reduceMotion) {
    const heading = document.querySelector('[data-blur]');
    const name = document.createElement('span');
    name.className = 'w';
    name.textContent = heading.textContent;
    heading.replaceChildren(name);

    document.querySelectorAll('.zw-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const bounds = card.getBoundingClientRect();
        card.style.setProperty('--mx', (event.clientX - bounds.left) + 'px');
        card.style.setProperty('--my', (event.clientY - bounds.top) + 'px');
      }, { passive: true });
    });

    if ('IntersectionObserver' in window) {
      const reveal = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.classList.add('zw-project--enter');
          reveal.unobserve(target);
        });
      }, { threshold: 0.18 });
      document.querySelectorAll('.zw-project').forEach((card) => reveal.observe(card));
    }
  }
})();
