const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#nav');
const mobile = window.matchMedia('(max-width: 740px)');

if (menu && navigation) {
  document.documentElement.classList.add('menu-ready');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  }

  function updateMenu() {
    if (!mobile.matches && document.activeElement === menu) {
      navigation.querySelector('a').focus();
    }
    menu.hidden = !mobile.matches;
    setMenu(false);
  }

  menu.addEventListener('click', () => {
    setMenu(menu.getAttribute('aria-expanded') !== 'true');
  });
  navigation.addEventListener('click', (event) => {
    if (mobile.matches && event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  mobile.addEventListener('change', updateMenu);
  updateMenu();
}

function trackWhatsApp(url, label, placement) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'whatsapp_click',
    link_url: url,
    link_text: label,
    placement,
    page_path: window.location.pathname
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'ads_conversion_Contacto_1');
  }
}

document.querySelectorAll('a[data-whatsapp]').forEach((link) => {
  link.addEventListener('click', () => {
    trackWhatsApp(link.href, link.getAttribute('aria-label') || link.textContent.trim(), link.dataset.whatsapp);
  });
});

const form = document.querySelector('#contact-form');

if (form) {
  const goal = new URLSearchParams(window.location.search).get('objetivo');
  const service = form.elements.namedItem('servicio');
  const presets = new Map([
    ['web', 'Página web'],
    ['institucional', 'Web institucional'],
    ['landing', 'Landing page'],
    ['ecommerce', 'Tienda online (ecommerce)'],
    ['catalogo', 'Catálogo digital'],
    ['sistemas', 'Sistemas comerciales'],
    ['automatizacion', 'Automatización e IA'],
    ['datos', 'Datos y dashboards'],
    ['ventas', 'Quiero generar más consultas y ventas']
  ]);
  if (presets.has(goal)) service.value = presets.get(goal);
  form.hidden = false;

  form.addEventListener('input', (event) => {
    if (event.target.matches('input, textarea')) event.target.setCustomValidity('');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('nombre').trim();
    const business = data.get('negocio').trim();
    const project = data.get('proyecto').trim();

    for (const [field, value] of [['nombre', name], ['proyecto', project]]) {
      if (!value) form.elements.namedItem(field).setCustomValidity('Completá este campo.');
    }
    if (!form.reportValidity()) return;

    const message = [
      '¡Hola, DataVantex! Quiero consultar por un proyecto.',
      'Nombre: ' + name
    ];
    if (business) message.push('Negocio: ' + business);
    message.push('Me interesa: ' + data.get('servicio'), 'Proyecto: ' + project);

    const destination = new URL(form.dataset.whatsappUrl);
    destination.searchParams.set('text', message.join('\n'));
    trackWhatsApp(form.dataset.whatsappUrl, 'Continuar en WhatsApp', 'formulario');
    window.location.assign(destination.href);
  });
}

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && 'animate' in Element.prototype) {
  const active = new Set();
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (motion.matches || target.contains(document.activeElement)) continue;
      const animation = target.animate(
        [{ opacity: 0.85, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
        { duration: 420, easing: 'cubic-bezier(.22, .61, .36, 1)' }
      );
      active.add(animation);
      animation.onfinish = animation.oncancel = () => active.delete(animation);
    }
  }, { threshold: 0.12 });

  if (!motion.matches) {
    document.querySelectorAll('.section-head, .project-media, .process-steps, .faq-list').forEach((item) => observer.observe(item));
  }

  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    observer.disconnect();
    active.forEach((animation) => animation.cancel());
    active.clear();
  });
}

const heroVideo = document.querySelector('.hero-video');

if (heroVideo) {
  const hero = heroVideo.closest('.hero');
  const portrait = window.matchMedia('(orientation: portrait)');

  function updateHeroVideo() {
    hero.classList.remove('is-video-playing');
    if (motion.matches) {
      heroVideo.pause();
      heroVideo.removeAttribute('src');
      heroVideo.load();
      return;
    }

    heroVideo.src = portrait.matches ? heroVideo.dataset.portrait : heroVideo.dataset.landscape;
    heroVideo.play().catch(() => {});
  }

  heroVideo.addEventListener('playing', () => {
    if (!motion.matches) hero.classList.add('is-video-playing');
  });
  heroVideo.addEventListener('error', () => hero.classList.remove('is-video-playing'));
  portrait.addEventListener('change', updateHeroVideo);
  motion.addEventListener('change', updateHeroVideo);
  updateHeroVideo();
}
