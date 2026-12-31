(() => {
  const reveal = document.querySelectorAll('[data-reveal]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('animate-in', 'in-view');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px 100px 0px' });

    for (const item of reveal) {
      item.classList.add('awaiting-reveal');
      observer.observe(item);
    }
  }

  const timelines = document.querySelectorAll('.timeline');
  if (!timelines.length) return;
  const updateTimelines = () => {
    for (const timeline of timelines) {
      const line = timeline.querySelector('.timeline-progress');
      const top = timeline.getBoundingClientRect().top;
      const lineHeight = Math.max(0, timeline.offsetHeight - 60);
      const fraction = Math.min(1, Math.max(0, (innerHeight - top - 30) / (lineHeight + innerHeight * 0.4)));
      line.style.height = `${lineHeight * fraction}px`;
    }
  };

  updateTimelines();
  window.addEventListener('scroll', updateTimelines, { passive: true });
  window.addEventListener('resize', updateTimelines);
})();
