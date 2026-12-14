const pages = [...document.querySelectorAll('main > [data-page]')];
const links = [...document.querySelectorAll('.site-header nav a')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const numberFormat = new Map();

function setPage(index) {
  const section = pages[index];
  const position = String(index + 1).padStart(2, '0');
  document.querySelector('#current-page').textContent = position;
  document.querySelector('.page-track').style.setProperty('--position', `${(index + 1) / pages.length * 100}%`);
  links.forEach(link => {
    if (link.hash === '#' + section.dataset.group) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

if (pages.length) {
  document.querySelector('#page-total').textContent = String(pages.length).padStart(2, '0');
  pages.forEach((page, index) => {
    const folio = page.querySelector('.folio');
    if (folio) folio.textContent = `${String(index + 1).padStart(2, '0')} / ${String(pages.length).padStart(2, '0')}`;
  });
  let scheduled = false;
  function updateReadingPosition() {
    scheduled = false;
    const readingLine = window.innerHeight * .46;
    const index = pages.findIndex(page => {
      const { top, bottom } = page.getBoundingClientRect();
      return top <= readingLine && bottom > readingLine;
    });
    if (index >= 0) setPage(index);
  }
  function scheduleReadingPosition() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateReadingPosition);
  }
  window.addEventListener('scroll', scheduleReadingPosition, { passive: true });
  window.addEventListener('resize', scheduleReadingPosition);
  scheduleReadingPosition();

  const revealObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add(target.hasAttribute('data-page') ? 'arrived' : 'is-visible');
      if (target.hasAttribute('data-count') && !reducedMotion.matches) animateCount(target);
      revealObserver.unobserve(target);
    }
  }, { threshold: .17 });
  pages.forEach(page => revealObserver.observe(page));
  document.querySelectorAll('[data-count], .sample').forEach(item => revealObserver.observe(item));
}

function animateCount(element) {
  const finalValue = Number(element.dataset.count);
  const decimals = Number(element.dataset.decimals || 0);
  if (!numberFormat.has(decimals)) {
    numberFormat.set(decimals, new Intl.NumberFormat('ko-KR', {
      minimumFractionDigits: decimals, maximumFractionDigits: decimals,
    }));
  }
  const formatter = numberFormat.get(decimals);
  const original = element.textContent;
  const start = performance.now();
  function frame(now) {
    const progress = Math.min((now - start) / 690, 1);
    if (progress === 1 || reducedMotion.matches || window.matchMedia('print').matches) {
      element.textContent = original;
      return;
    }
    element.textContent = formatter.format(finalValue * (1 - (1 - progress) ** 3));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const viewer = document.querySelector('.viewer');
if (viewer?.showModal) {
  const image = viewer.querySelector('img');
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-enlarge]');
    if (!link) return;
    event.preventDefault();
    image.src = link.href;
    image.alt = link.querySelector('img')?.alt || link.textContent.trim();
    viewer.showModal();
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => { image.removeAttribute('src'); });
}
