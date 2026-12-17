// Medición compartida de Academy (misma lógica que el script de la landing).
// Guarda de dónde vino la visita (UTM) mientras dure la visita
(function () {
  var p = new URLSearchParams(location.search);
  if (p.get('utm_source')) {
    sessionStorage.setItem('fluxy_src', p.get('utm_source') + (p.get('utm_content') ? '/' + p.get('utm_content') : ''));
  }
})();
// Mide cada botón y suma el origen al mensaje de WhatsApp
document.addEventListener('click', function (e) {
  var src = sessionStorage.getItem('fluxy_src') || 'directo';
  // Conversión: cualquier botón que abre WhatsApp
  var wa = e.target.closest('a[href*="wa.me"]');
  if (wa && window.gtag) gtag('event', 'contacto_whatsapp', { cta: wa.dataset.cta || 'WhatsApp', origen: src });
  if (wa && window.fbq) fbq('track', 'Contact', { cta: wa.dataset.cta || 'WhatsApp', origen: src });
  if (wa && window.ttq) ttq.track('Contact', { content_name: wa.dataset.cta || 'WhatsApp' });
  var a = e.target.closest('[data-cta]');
  if (!a) return;
  if (a.href && a.href.indexOf('wa.me') > -1 && a.href.indexOf('v%C3%ADa') === -1) {
    var u = new URL(a.href);
    u.searchParams.set('text', (u.searchParams.get('text') || 'Me interesa Fluxy') + ' (vía ' + src + ')');
    a.href = u.toString();
  }
  if (window.gtag) gtag('event', 'cta_click', { cta: a.dataset.cta, origen: src });
  if (window.fbq && a.href && a.href.indexOf('app.fluxy-ai.com/register') > -1) fbq('trackCustom', 'ClicRegistro', { cta: a.dataset.cta, origen: src });
  if (window.ttq && a.href && a.href.indexOf('app.fluxy-ai.com/register') > -1) ttq.track('ClickButton', { content_name: a.dataset.cta, description: 'registro' });
});
// Borde del menú al hacer scroll
(function () {
  var nav = document.getElementById('nav');
  if (!nav) return;
  addEventListener('scroll', function () { nav.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
})();
// Menú desplegable en celular
(function () {
  var nav = document.getElementById('nav'), btn = nav && nav.querySelector('.nav-toggle');
  if (!btn) return;
  function set(open) { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú'); }
  btn.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  nav.querySelectorAll('.nav-links a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
