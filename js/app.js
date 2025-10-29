(() => {
  // 1) 初回リビール（firstView など）
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        // 一度入れたら監視解除（無駄な計算を減らす）
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

  document.querySelectorAll('[data-animate]').forEach(el => io.observe(el));

  // 2) スクロールでヘッダー背景
  const header = document.querySelector('header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 100) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 3) ページトップボタン
  const toTop = document.getElementById('toTop');
  if (toTop) {
    const onScrollBtn = () => {
      if (window.scrollY > 320) toTop.classList.add('is-show');
      else toTop.classList.remove('is-show');
    };
    window.addEventListener('scroll', onScrollBtn, { passive: true });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    onScrollBtn();
  }
})();
