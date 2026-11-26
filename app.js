const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const closeMenu = () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menú');
  mobileNav.hidden = true;
  mobileNav.classList.remove('is-entering');
};
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  mobileNav.hidden = isOpen;
  mobileNav.classList.toggle('is-entering', !isOpen);
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  closeMenu();
  const destination = document.getElementById(link.hash.slice(1));
  if (destination) {
    destination.setAttribute('tabindex', '-1');
    destination.focus({ preventScroll: true });
  }
}));
// Activate the collapsible menu only after its controls are ready.
document.documentElement.classList.add('js-ready');
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 901px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});

// Height transitions are short, interruptible and confined to the accordion.
// Native details, summary focus and no-JavaScript behavior are preserved.
const disclosures = [];
document.querySelectorAll('.fragrance').forEach(detail => {
  const summary = detail.querySelector('summary');
  const content = detail.querySelector('.fragrance-body');
  let desiredOpen = detail.open;
  let animation;
  detail.removeAttribute('name');

  const settle = () => {
    animation?.cancel();
    animation = null;
    detail.open = desiredOpen;
    detail.style.height = '';
    detail.style.overflow = '';
  };
  const setOpen = next => {
    desiredOpen = next;
    if (reduceMotion.matches || typeof detail.animate !== 'function') {
      settle();
      return;
    }
    const startHeight = detail.getBoundingClientRect().height;
    animation?.cancel();
    detail.style.height = `${startHeight}px`;
    detail.style.overflow = 'hidden';
    detail.open = true;
    const styles = getComputedStyle(detail);
    const borders = parseFloat(styles.borderTopWidth) + parseFloat(styles.borderBottomWidth);
    const targetHeight = summary.getBoundingClientRect().height + borders +
      (next ? content.getBoundingClientRect().height : 0);
    animation = detail.animate([
      { height: `${startHeight}px` },
      { height: `${targetHeight}px` }
    ], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
    animation.onfinish = settle;
  };
  const controller = { detail, setOpen, settle };
  disclosures.push(controller);
  summary.addEventListener('click', event => {
    event.preventDefault();
    const next = !desiredOpen;
    if (next) disclosures.forEach(other => {
      if (other !== controller && other.detail.open) other.setOpen(false);
    });
    setOpen(next);
  });
});
reduceMotion.addEventListener('change', () => disclosures.forEach(item => item.settle()));

// Granular, replayable entrances. Observers never take over scrolling, and
// switching tabs keeps future section animations available.
if ('IntersectionObserver' in window) {
  const navigationLinks = [...document.querySelectorAll('.header nav a, .mobile-nav a')];
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-10% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('main > section[id]').forEach(section => sectionObserver.observe(section));

  const targets = new Set();
  const register = (selector, kind = 'rise', stagger = 0) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.dataset.reveal = kind;
      element.style.setProperty('--reveal-delay', `${stagger ? (index % 3) * stagger : 0}ms`);
      targets.add(element);
    });
  };

  // Words keep their real text nodes, whitespace, emphasis and explicit breaks.
  // No duplicated titles or aria-hidden copies are introduced.
  document.querySelectorAll('main h1, main h2').forEach(heading => {
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let wordIndex = 0;
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(part => {
        if (!part || /^\s+$/.test(part)) {
          fragment.append(document.createTextNode(part));
          return;
        }
        const window = document.createElement('span');
        window.className = 'word-window';
        const word = document.createElement('span');
        word.className = 'motion-word';
        word.textContent = part;
        word.style.setProperty('--word-delay', `${Math.min(wordIndex++ * 55, 275)}ms`);
        window.append(word);
        fragment.append(window);
      });
      node.replaceWith(fragment);
    });
    heading.dataset.reveal = 'heading';
    targets.add(heading);
  });

  register('.hero-copy > .eyebrow, .hero-description, .hero-copy > .button, .hero-bottom', 'rise', 65);
  register('.hero-image', 'hero');
  register('.facts > p', 'detail', 90);
  register('.section-heading > *, .collection-intro > p, .collection-instruction, .availability', 'rise', 60);
  register('.collection-photo, .essence-photo', 'photo');
  register('.fragrance summary', 'detail', 70);
  register('.fragrance-body > p, .fragrance-body > .text-link', 'rise', 45);
  register('.notes > li', 'detail', 45);
  register('.essence-copy > p, .essence-copy > a', 'rise', 65);
  register('.opinions-intro > p', 'rise', 65);
  register('.opinion-card', 'card', 110);
  register('.visit-grid > div', 'card', 110);
  register('.visit-grid h3, .visit-grid p, .visit-grid .text-link', 'rise', 55);
  register('.contact > p, .contact > a', 'rise', 65);
  register('.footer-top > *, .footer-bottom', 'rise', 45);

  const reveal = element => element.classList.add('is-visible');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) reveal(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -7% 0px' });

  // Reset only after leaving a generous viewport buffer; this prevents flicker
  // near the trigger and makes a return visit feel just as considered.
  const resetObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting || entry.target.contains(document.activeElement)) return;
      entry.target.classList.remove('is-visible');
    });
  }, { threshold: 0, rootMargin: '160px 0px 160px 0px' });

  targets.forEach(element => {
    revealObserver.observe(element);
    resetObserver.observe(element);
  });
  const applyMotionPreference = () => {
    document.documentElement.classList.toggle('motion-ready', !reduceMotion.matches);
    if (reduceMotion.matches) targets.forEach(reveal);
  };
  applyMotionPreference();
  reduceMotion.addEventListener('change', applyMotionPreference);

  // Keyboard navigation reveals a focused link immediately, even during entry.
  document.addEventListener('focusin', event => {
    const element = event.target.closest('[data-reveal]');
    if (element) reveal(element);
  });
  window.addEventListener('beforeprint', () => targets.forEach(reveal));
  window.addEventListener('pageshow', () => targets.forEach(element => {
    const rect = element.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) reveal(element);
  }));

  // Leave footer controls clear of the floating contact shortcut.
  const footerObserver = new IntersectionObserver(entries => {
    document.body.classList.toggle('at-footer', entries[0].isIntersecting);
  }, { threshold: 0 });
  footerObserver.observe(document.querySelector('footer'));
}

document.querySelector('#year').textContent = new Date().getFullYear();
