(() => {
  const header = document.querySelector('.site-header');
  const menu = header.querySelector('#main-nav');
  const toggle = header.querySelector('.menu-toggle');
  const profile = document.getElementById('profile');
  const closing = document.getElementById('closing');
  const links = [...menu.querySelectorAll('a')];
  const pages = [...document.querySelectorAll('main > [data-page]')];
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    menu.classList.toggle('open', open);
  }
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  header.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  pages.forEach((page, index) => {
    let footer = page.querySelector('[data-page-number]');
    if (!footer) {
      footer = document.createElement('footer');
      footer.dataset.pageNumber = '';
      page.append(footer);
    }
    footer.textContent = [index + 1, pages.length].map(value => String(value).padStart(2,'0')).join(' / ');
    const stageNumber = page.querySelector('.intro-number');
    if (stageNumber) stageNumber.textContent = footer.textContent;
  });
  const markers = links.map(link => document.getElementById(link.hash.slice(1)));
  function updateHeader() {
    const height = header.offsetHeight;
    document.documentElement.style.setProperty('--header-height', height + 'px');
    const pastIntro = !profile || profile.getBoundingClientRect().top <= height + 4;
    const atClosing = closing && closing.getBoundingClientRect().top <= height + 4;
    header.classList.toggle('is-visible', pastIntro && !atClosing);
    header.classList.toggle('is-closing', Boolean(atClosing));
    if (atClosing && menu.classList.contains('open')) setMenu(false);
    let active = 0;
    let nearestTop = -Infinity;
    markers.forEach((target,index) => {
      const top = target?.getBoundingClientRect().top ?? Infinity;
      if (top <= height + 28 && top > nearestTop) {
        active = index;
        nearestTop = top;
      }
    });
    links.forEach((link,index) => {
      if (index === active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  updateHeader();
  addEventListener('scroll', updateHeader, { passive:true });
  addEventListener('resize', updateHeader);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || reduced.matches || window.frameElement?.hasAttribute('data-editing')) return;
  const animations = new Set();
  const counters = new Map();
  function finish() {
    animations.forEach(animation => animation.cancel());
    animations.clear();
    counters.forEach((entry, element) => {
      cancelAnimationFrame(entry.frame);
      element.textContent = entry.text;
    });
    counters.clear();
  }
  addEventListener('beforeprint', finish);
  reduced.addEventListener('change', event => { if (event.matches) finish(); });
  function animate(element, frames, duration, delay = 0) {
    if (!element.animate) return;
    const animation = element.animate(frames, { duration, delay, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'backwards' });
    animations.add(animation);
    animation.onfinish = () => animations.delete(animation);
  }
  function count(element, start) {
    const text = element.textContent;
    const value = Number(element.dataset.count);
    const digits = Number(element.dataset.decimals || 0);
    if (!Number.isFinite(value) || !Number.isInteger(digits) || digits < 0 || digits > 10) return;
    const formatter = new Intl.NumberFormat('ko-KR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
    element.style.setProperty('--count-width', Math.ceil(element.getBoundingClientRect().width) + 'px');
    const state = { text, frame: 0 };
    const step = now => {
      const progress = Math.min(1, (now - start) / 1200);
      if (progress === 1) {
        element.textContent = text;
        counters.delete(element);
        return;
      }
      element.textContent = (element.dataset.prefix || '') + formatter.format(value * (1 - (1 - progress) ** 3)) + (element.dataset.suffix || '');
      state.frame = requestAnimationFrame(step);
    };
    counters.set(element, state);
    step(start);
  }
  function run(group) {
    if (reduced.matches) return;
    const start = performance.now();
    group.querySelectorAll('[data-reveal]').forEach((element, index) => {
      animate(element, [{ opacity: .25, translate: '0 16px' }, { opacity: 1, translate: '0 0' }], 550, Math.min(index * 60, 240));
    });
    group.querySelectorAll('[data-count]').forEach(element => count(element, start));
    group.querySelectorAll('[data-bar]').forEach(element => animate(element, [{ scale: '0 1' }, { scale: '1 1' }], 1200));
    group.querySelectorAll('[data-graph-stroke]').forEach(element => {
      const length = Number(element.getAttribute('pathLength'));
      if (length > 0) animate(element, [{ strokeDashoffset: length }, { strokeDashoffset: 0 }], 1200);
    });
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      run(target);
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  pages.forEach(page => observer.observe(page));
})();

// Only scroll drives the viewpoint. The camera flash is a single timed exposure.
(() => {
  const intro = document.querySelector('#intro');
  const stage = intro?.querySelector('.hero-stage');
  const flash = document.querySelector('.booth-flash');
  const lens = stage?.querySelector('.booth-lens');
  const entrance = stage?.querySelector('.studio-image');
  if (!stage || !flash || !entrance || !CSS.supports('position', 'sticky') ||
      window.frameElement?.hasAttribute('data-editing')) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = (value, start, end) => {
    const t = clamp((value - start) / (end - start));
    return t * t * (3 - 2 * t);
  };
  const mix = (from, to, amount) => from + (to - from) * amount;
  const px = value => value.toFixed(2) + 'px';
  const shutterPoint = .92;
  const flashDelay = 120;
  const flashRise = 45;
  let scheduled = false;
  let previous = -1;
  let armed = true;
  let exposure;
  let flare;
  let releaseShutter;
  let holdFraction = 0;

  function releaseCamera() {
    clearTimeout(releaseShutter);
    stage.classList.remove('is-shooting');
  }

  function resetFlash() {
    releaseCamera();
    exposure?.cancel();
    flare?.cancel();
  }

  function fireShutter() {
    resetFlash();
    stage.classList.add('is-shooting');
    flare = lens?.animate([
      { opacity:0, scale:.5, offset:0 },
      { opacity:1, scale:1, offset:.22 },
      { opacity:.85, scale:1.13, offset:.52 },
      { opacity:0, scale:1.43, offset:1 },
    ], { duration:280, easing:'linear' });
    exposure = flash.animate([
      { opacity:0, offset:0 },
      { opacity:1, offset:flashRise / 780 },
      { opacity:1, offset:.12 },
      { opacity:.42, offset:.43 },
      { opacity:.12, offset:.71 },
      { opacity:0, offset:1 },
    ], { delay:flashDelay, duration:780, easing:'linear' });
    // Release the shot at peak exposure, while the screen is entirely white.
    releaseShutter = setTimeout(releaseCamera, flashDelay + flashRise + 10);
  }

  function render() {
    scheduled = false;
    if (motion.matches) return;
    const rect = intro.getBoundingClientRect();
    const { clientWidth:width, clientHeight:height } = stage;
    const holdLength = height * holdFraction;
    const travel = Math.max(1, rect.height - stage.offsetHeight - holdLength);
    const distance = -rect.top;
    // Pause after the monitor has fully lit, then continue toward the shutter.
    const heldDistance = Math.min(holdLength, Math.max(0, distance - travel * .86));
    const progress = clamp((distance - heldDistance) / travel);

    if (progress < .68 && !armed) {
      armed = true;
      resetFlash();
    }
    // Accept a fast swipe into the white interlude, while skipping direct
    // jumps to the profile or later cases.
    if (armed && progress >= shutterPoint) {
      armed = false;
      if (previous >= 0 && rect.bottom > -height * .5 && flash.animate) fireShutter();
    }
    if (progress === previous && progress !== 0) return;

    // Move past the mirror and turn toward the right-hand curtain in the
    // original cover image. The anchors are fractions of the uncropped photo.
    const imageHeight = entrance.offsetHeight;
    const ratio = (entrance.naturalWidth || 1536) / (entrance.naturalHeight || 1024);
    const drawnWidth = Math.max(width, imageHeight * ratio);
    const drawnHeight = drawnWidth / ratio;
    const narrow = matchMedia('(max-width: 700px)').matches;
    const horizontalCrop = narrow ? .24 : .5;
    const turn = ease(progress, .045, .245);
    const aimX = mix(.443, .472, turn);
    const farX = (width - drawnWidth) * horizontalCrop + drawnWidth * aimX;
    const farY = (imageHeight - drawnHeight) * .5 + drawnHeight * .525;
    const walk = ease(progress, .015, .43);
    const alignment = ease(progress, .035, .27);
    const scale = 1 + walk * 3.55;
    const destinationX = farX + (width * .5 - farX) * alignment;
    const destinationY = farY + (height * .52 - farY) * alignment;
    const approach = clamp((progress - .25) / .39);
    const open = ease(progress, .57, .79);
    const booth = ease(progress, .59, .75);
    const sway = Math.sin(progress * 47) * 5 * ease(progress, .10, .35);

    const frame = {
      'photo-x': (destinationX - farX * scale).toFixed(2) + 'px',
      'photo-y': (destinationY - farY * scale).toFixed(2) + 'px',
      'photo-scale': scale.toFixed(3),
      'intro-copy': (1 - ease(progress, .01, .19)).toFixed(3),
      'copy-rise': (-26 * ease(progress, .01, .19)).toFixed(2) + 'px',
      'approach-opacity': ease(progress, .30, .43).toFixed(3),
      'approach-scale': (1 + approach * 1.47).toFixed(3),
      'approach-x': px(width * .025 * (1 - ease(progress, .26, .46))),
      'approach-y': (sway * (1 - open)).toFixed(2) + 'px',
      'threshold-opacity': ease(progress, .54, .635).toFixed(3),
      'curtain-draw': (open * 128).toFixed(2) + '%',
      'curtain-angle': (open * 21).toFixed(2) + 'deg',
      'booth-shade': (ease(progress, .25, .50) * (1 - booth)).toFixed(3),
      'interior-scale': (1 + booth * (narrow ? .24 : .35)).toFixed(3),
      'monitor-power': ease(progress, .77, .83).toFixed(3),
      'whiteout': progress >= shutterPoint ? '1' : '0',
    };
    for (const [key, value] of Object.entries(frame)) {
      stage.style.setProperty('--' + key, value);
    }

    previous = progress;
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(render);
  }

  function applyPreference() {
    intro.classList.toggle('intro-motion', !motion.matches);
    if (motion.matches) {
      resetFlash();
      stage.removeAttribute('style');
      previous = 0;
      armed = true;
    } else {
      refreshGeometry();
    }
  }

  function refreshGeometry() {
    holdFraction = Number(getComputedStyle(intro).getPropertyValue('--lit-monitor-hold'));
    previous = -1;
    schedule();
  }

  applyPreference();
  addEventListener('scroll', schedule, { passive:true });
  addEventListener('resize', refreshGeometry);
  entrance.addEventListener('load', refreshGeometry, { once:true });
  motion.addEventListener('change', applyPreference);
  addEventListener('beforeprint', resetFlash);
})();

(() => {
  const button = document.querySelector('.closing-button');
  const intro = document.getElementById('intro');
  if (!button || !intro || !Element.prototype.animate) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let returning = false;
  button.addEventListener('click', async event => {
    if (motion.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (returning) return;

    returning = true;
    const flash = document.createElement('div');
    flash.className = 'return-flash';
    flash.setAttribute('aria-hidden', 'true');
    document.body.append(flash);
    try {
      const shutter = flash.animate([{ opacity:0 }, { opacity:1 }], {
        duration:100, easing:'ease-out', fill:'forwards'
      });
      await shutter.finished;
      if (location.hash !== button.hash) history.pushState(null, '', button.hash);
      window.scrollTo({ top:0, behavior:'instant' });
      intro.focus({ preventScroll:true });
      await flash.animate([{ opacity:1 }, { opacity:0 }], {
        duration:260, easing:'ease-out', fill:'forwards'
      }).finished;
    } finally {
      flash.remove();
      returning = false;
    }
  });
})();

const viewer = document.createElement('dialog');
const closeViewer = document.createElement('button');
closeViewer.type = 'button';
closeViewer.textContent = '닫기';
viewer.append(closeViewer);
document.body.append(viewer);
closeViewer.addEventListener('click', () => viewer.close());

document.querySelectorAll('.zoom').forEach(button => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    const chart = button.querySelector('.chart-window');
    const enlarged = (chart || image).cloneNode(true);
    viewer.replaceChildren(closeViewer, enlarged);
    viewer.showModal();
  });
});
