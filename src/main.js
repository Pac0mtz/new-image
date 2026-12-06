// ===== Bilingual EN/ES =====
const T = {
  en: {
    'nav.about': 'About', 'nav.services': 'Services', 'nav.book': 'Book', 'nav.visit': 'Visit', 'nav.cta': 'Book Now',
    'hero.badge': '20 Google reviews',
    'hero.tag': 'your new image is waiting',
    'hero.sub': 'Cuts, color, fades, nails, brows & makeup — one family salon on North Ave where everyone sits in the chair. Walk-ins welcome.',
    'hero.cta1': 'Book an Appointment',
    'marquee': 'Haircuts ✦ Color ✦ Fades ✦ Kids ✦ Nails ✦ Acrylic ✦ Eyebrows ✦ Makeup ✦ Walk-ins Welcome ✦ ',
    'about.h': 'The Salon', 'about.es': 'the salon',
    'about.big': 'One neighborhood salon for <span class="hl">the whole family</span> — dad\'s fade, mom\'s color, the kids\' back-to-school cuts, your nails before the weekend.',
    'about.p1': 'No attitude, no pressure, no salon speak. Experienced stylists and barbers who listen, explain what works for your hair, and do it right — in English or Spanish.',
    'about.p2': 'Walk in when a chair is free, or book ahead in under a minute. Fair prices, said out loud, before we start.',
    'stat1': 'Google rating', 'stat2': 'Client reviews', 'stat3n': '7 days', 'stat3': 'Open every week',
    'svc.h': 'Services', 'svc.es': 'services',
    's1.es': 'clean lines, every time', 's2.es': 'everyday to big day',
    's3.es': 'patient with little ones', 's4.es': 'all in one visit',
    's1.h': 'Cuts & Fades', 's1.p': 'Men\'s cuts, skin fades, tapers, beard trims and kids\' cuts — clean lines that grow out well.',
    's2.h': 'Color & Styling', 's2.p': 'Full color, highlights, balayage, blowouts and styling — everyday looks or special occasions.',
    's3.h': 'Kids\' Haircuts', 's3.p': 'Patient stylists who take their time with little ones. First haircuts welcome — in and out, no tears (most days).',
    's4.h': 'Nails, Brows & Makeup', 's4.p': 'Manicure, pedicure, acrylic nails, eyebrow threading and makeup — everything done in one visit.',
    'why.h': 'Why Us', 'why.es': 'why us',
    'w1.h': 'Everyone\'s Welcome', 'w1.p': 'Men, women, kids, seniors — all hair types and textures, in English or Spanish. One salon for the whole household.',
    'w2.h': 'Honest Prices', 'w2.p': 'Clear prices before we start. No surprise add-ons, no pushing products you don\'t need.',
    'w3.h': 'Easy Booking', 'w3.p': 'Book online in a minute, call, or walk in. Same-week appointments almost always available.',
    'book.h': 'Book Your Chair',
    'book.lede': 'Tell us what you need and when — we confirm by text or call. Walk-ins welcome when a chair is free.',
    'f.name': 'Your name', 'f.phone': 'Phone', 'f.service': 'Service', 'f.time': 'Preferred day & time',
    'f.time.ph': 'e.g. Saturday morning', 'f.msg': 'Anything we should know?',
    'f.msg.ph': 'Hair length, style reference, how many people…',
    'f.submit': 'Request Appointment', 'f.note': 'We confirm by text or call.',
    'ok.h': 'Request received',
    'ok.p': 'Thank you — your email app should open with your booking details. If it doesn\'t, call (773) 414-7130 and mention your request.',
    'visit.h': 'Visit', 'visit.es': 'visit us', 'visit.park': 'Street parking available.', 'visit.map': 'Open in Google Maps →',
    'visit.hours': 'Hours', 'visit.contact': 'Contact',
    'h.mf': 'Monday – Friday', 'h.sat': 'Saturday', 'h.sun': 'Sunday',
    'ft.salon': 'The Salon',
    'ft.tag': 'Family hair salon on North Ave, Chicago. Cuts, color, nails & more for everyone.<br>Se habla español.',
    'ft.menu': 'Menu', 'ft.contact': 'Contact',
    services: ['Choose…', 'Men\'s cut / fade', 'Women\'s cut', 'Color / highlights', 'Kids\' haircut', 'Blowout / styling', 'Manicure / pedicure', 'Acrylic nails', 'Eyebrow threading', 'Makeup', 'Multiple / family visit'],
    errName: 'Please enter your name.', errPhone: 'Please enter a valid phone number.', errService: 'Please choose a service.',
    mailSubject: 'Appointment Request — ',
    "x.back": "← All services", "x.more": "More Services", "x.morees": "more services",
    "cta.es2": "book your chair",
    "p.cuts-fades": "sharp & clean", "p.color-styling": "color & shine", "p.kids-haircuts": "patient & gentle", "p.nails-beauty": "all in one visit",
    "m.welcome": "Welcome", "m.sub": "Choose your language",
    "x.cuts-fades": "Cuts & Fades", "l.cuts-fades": "Sharp, clean cuts that grow out well — from classic scissor cuts to skin fades, tapers and beard line-ups.", "i.cuts-fades.t": "What's included", "i.cuts-fades.tes": "what's included", "n.cuts-fades.t": "Good to know", "n.cuts-fades": "Most cuts take 30–45 minutes. Walk-ins are welcome when a chair is free, but booking ahead guarantees your slot — Saturdays fill fast.",
    "i.cuts-fades.0": "Consultation before we pick up the clippers",
    "i.cuts-fades.1": "Precision cut or fade, finished with detail work",
    "i.cuts-fades.2": "Beard trim and line-up on request",
    "i.cuts-fades.3": "Hot towel and neckline finish",
    "i.cuts-fades.4": "Styling tips so it looks right at home",
    "x.color-styling": "Color & Styling", "l.color-styling": "Full color, highlights, balayage and gloss — plus blowouts and styling for everyday wear or your big day.", "i.color-styling.t": "What's included", "i.color-styling.tes": "what's included", "n.color-styling.t": "Good to know", "n.color-styling": "Color services take 1.5–3 hours depending on length and technique. Bring a photo of what you like — we'll tell you honestly what works for your hair.",
    "i.color-styling.0": "Color consultation and strand test if needed",
    "i.color-styling.1": "Full color, highlights or balayage application",
    "i.color-styling.2": "Gloss or toner for shine and tone",
    "i.color-styling.3": "Wash, treatment and blow-dry finish",
    "i.color-styling.4": "Care advice to keep your color longer",
    "x.kids-haircuts": "Kids' Haircuts", "l.kids-haircuts": "Patient stylists, zero rush, zero tears (most days). First haircuts welcome — with a little ceremony if you want one.", "i.kids-haircuts.t": "What's included", "i.kids-haircuts.tes": "what's included", "n.kids-haircuts.t": "Good to know", "n.kids-haircuts": "Weekday mornings are the calmest time for little ones. Bring a snack or a favorite toy — whatever helps them sit happy.",
    "i.kids-haircuts.0": "A patient stylist who takes their time",
    "i.kids-haircuts.1": "Parent stays right next to the chair",
    "i.kids-haircuts.2": "Gentle cut for little ones, sharp cut for teens",
    "i.kids-haircuts.3": "First-haircut keepsake lock on request",
    "i.kids-haircuts.4": "Quick visits — usually 20–30 minutes",
    "x.nails-beauty": "Nails, Brows & Makeup", "l.nails-beauty": "Manicure, pedicure, acrylic sets, eyebrow threading and makeup — get everything done in one visit.", "i.nails-beauty.t": "What's included", "i.nails-beauty.tes": "what's included", "n.nails-beauty.t": "Good to know", "n.nails-beauty": "Combine services in one visit — many clients book nails while their color processes. Ask us when you book and we'll plan the timing.",
    "i.nails-beauty.0": "Classic manicure and pedicure",
    "i.nails-beauty.1": "Full acrylic sets, fills and repairs",
    "i.nails-beauty.2": "Eyebrow threading and shaping",
    "i.nails-beauty.3": "Makeup for events and special occasions",
    "i.nails-beauty.4": "Huge color wall — pick your shade in person"
  },
  es: {
    'nav.about': 'Nosotros', 'nav.services': 'Servicios', 'nav.book': 'Reservar', 'nav.visit': 'Visítanos', 'nav.cta': 'Reservar',
    'hero.badge': '20 reseñas en Google',
    'hero.tag': 'tu nueva imagen te espera',
    'hero.sub': 'Cortes, color, desvanecidos, uñas, cejas y maquillaje — un salón familiar en North Ave donde todos son bienvenidos. Sin cita también.',
    'hero.cta1': 'Reservar una Cita',
    'marquee': 'Cortes ✦ Color ✦ Desvanecidos ✦ Niños ✦ Uñas ✦ Acrílicas ✦ Cejas ✦ Maquillaje ✦ Sin Cita ✦ ',
    'about.h': 'El Salón', 'about.es': 'el salón',
    'about.big': 'Un salón del barrio para <span class="hl">toda la familia</span> — el fade de papá, el color de mamá, los cortes de los niños, tus uñas antes del fin de semana.',
    'about.p1': 'Sin actitud, sin presión. Estilistas y barberos con experiencia que escuchan, explican qué funciona para tu cabello, y lo hacen bien — en inglés o español.',
    'about.p2': 'Ven sin cita cuando haya silla libre, o reserva en menos de un minuto. Precios justos, dichos en voz alta, antes de empezar.',
    'stat1': 'Calificación Google', 'stat2': 'Reseñas de clientes', 'stat3n': '7 días', 'stat3': 'Abierto toda la semana',
    'svc.h': 'Servicios', 'svc.es': 'servicios',
    's1.es': 'cortes y desvanecidos', 's2.es': 'color y peinados',
    's3.es': 'cortes para niños', 's4.es': 'uñas, cejas y maquillaje',
    's1.h': 'Cortes y Fades', 's1.p': 'Cortes de hombre, desvanecidos, tapers, arreglo de barba y cortes de niños — líneas limpias que crecen bien.',
    's2.h': 'Color y Peinados', 's2.p': 'Color completo, highlights, balayage, blowouts y peinados — para el diario o ocasiones especiales.',
    's3.h': 'Cortes de Niños', 's3.p': 'Estilistas pacientes que se toman su tiempo con los pequeños. Primeros cortes bienvenidos.',
    's4.h': 'Uñas, Cejas y Maquillaje', 's4.p': 'Manicure, pedicure, uñas acrílicas, cejas con hilo y maquillaje — todo en una sola visita.',
    'why.h': 'Por Qué Nosotros', 'why.es': 'por qué nosotros',
    'w1.h': 'Todos Bienvenidos', 'w1.p': 'Hombres, mujeres, niños, abuelos — todo tipo de cabello, en inglés o español. Un salón para toda la casa.',
    'w2.h': 'Precios Honestos', 'w2.p': 'Precios claros antes de empezar. Sin sorpresas, sin empujarte productos que no necesitas.',
    'w3.h': 'Reserva Fácil', 'w3.p': 'Reserva en línea en un minuto, llama, o ven sin cita. Citas la misma semana casi siempre disponibles.',
    'book.h': 'Reserva Tu Silla',
    'book.lede': 'Dinos qué necesitas y cuándo — confirmamos por texto o llamada. Sin cita también bienvenido.',
    'f.name': 'Tu nombre', 'f.phone': 'Teléfono', 'f.service': 'Servicio', 'f.time': 'Día y hora preferida',
    'f.time.ph': 'ej. sábado por la mañana', 'f.msg': '¿Algo que debamos saber?',
    'f.msg.ph': 'Largo del cabello, estilo de referencia, cuántas personas…',
    'f.submit': 'Solicitar Cita', 'f.note': 'Confirmamos por texto o llamada.',
    'ok.h': 'Solicitud recibida',
    'ok.p': 'Gracias — tu correo debería abrirse con los detalles de tu cita. Si no, llama al (773) 414-7130 y menciona tu solicitud.',
    'visit.h': 'Visítanos', 'visit.es': 'visítanos', 'visit.park': 'Estacionamiento en la calle disponible.', 'visit.map': 'Abrir en Google Maps →',
    'visit.hours': 'Horario', 'visit.contact': 'Contacto',
    'h.mf': 'Lunes – Viernes', 'h.sat': 'Sábado', 'h.sun': 'Domingo',
    'ft.salon': 'El Salón',
    'ft.tag': 'Salón familiar en North Ave, Chicago. Cortes, color, uñas y más para todos.<br>We speak English.',
    'ft.menu': 'Menú', 'ft.contact': 'Contacto',
    services: ['Elige…', 'Corte de hombre / fade', 'Corte de mujer', 'Color / highlights', 'Corte de niño', 'Blowout / peinado', 'Manicure / pedicure', 'Uñas acrílicas', 'Cejas con hilo', 'Maquillaje', 'Varios / visita familiar'],
    errName: 'Por favor escribe tu nombre.', errPhone: 'Por favor escribe un teléfono válido.', errService: 'Por favor elige un servicio.',
    mailSubject: 'Solicitud de Cita — ',
    "x.back": "← Todos los servicios", "x.more": "Más Servicios", "x.morees": "más servicios",
    "cta.es2": "reserva tu silla",
    "p.cuts-fades": "cortes y fades", "p.color-styling": "color y peinados", "p.kids-haircuts": "con paciencia", "p.nails-beauty": "todo en una visita",
    "m.welcome": "Bienvenido", "m.sub": "Elige tu idioma",
    "x.cuts-fades": "Cortes y Fades", "l.cuts-fades": "Cortes limpios y precisos que crecen bien — desde corte clásico con tijera hasta skin fade, taper y arreglo de barba.", "i.cuts-fades.t": "Qué incluye", "i.cuts-fades.tes": "qué incluye", "n.cuts-fades.t": "Bueno saber", "n.cuts-fades": "La mayoría de los cortes toman 30–45 minutos. Sin cita es bienvenido cuando hay silla libre, pero reservar garantiza tu lugar — los sábados se llenan rápido.",
    "i.cuts-fades.0": "Consulta antes de empezar",
    "i.cuts-fades.1": "Corte o fade de precisión, con acabado detallado",
    "i.cuts-fades.2": "Arreglo y perfilado de barba si lo pides",
    "i.cuts-fades.3": "Toalla caliente y acabado de cuello",
    "i.cuts-fades.4": "Consejos para que se vea bien en casa",
    "x.color-styling": "Color y Peinados", "l.color-styling": "Color completo, highlights, balayage y brillo — además de blowouts y peinados para el diario o tu gran día.", "i.color-styling.t": "Qué incluye", "i.color-styling.tes": "qué incluye", "n.color-styling.t": "Bueno saber", "n.color-styling": "Los servicios de color toman 1.5–3 horas según el largo y la técnica. Trae una foto de lo que te gusta — te diremos con honestidad qué funciona para tu cabello.",
    "i.color-styling.0": "Consulta de color y prueba de mecha si hace falta",
    "i.color-styling.1": "Aplicación de color completo, highlights o balayage",
    "i.color-styling.2": "Brillo o toner para tono y luminosidad",
    "i.color-styling.3": "Lavado, tratamiento y secado final",
    "i.color-styling.4": "Consejos de cuidado para que el color dure más",
    "x.kids-haircuts": "Cortes de Niños", "l.kids-haircuts": "Estilistas pacientes, sin prisa, sin lágrimas (casi siempre). Primeros cortes bienvenidos — con su pequeña ceremonia si quieres.", "i.kids-haircuts.t": "Qué incluye", "i.kids-haircuts.tes": "qué incluye", "n.kids-haircuts.t": "Bueno saber", "n.kids-haircuts": "Las mañanas entre semana son el momento más tranquilo para los pequeños. Trae un snack o su juguete favorito — lo que les ayude a estar contentos.",
    "i.kids-haircuts.0": "Un estilista paciente que se toma su tiempo",
    "i.kids-haircuts.1": "Mamá o papá junto a la silla todo el tiempo",
    "i.kids-haircuts.2": "Corte suave para pequeños, corte fresco para adolescentes",
    "i.kids-haircuts.3": "Mechón de recuerdo del primer corte si lo pides",
    "i.kids-haircuts.4": "Visitas rápidas — normalmente 20–30 minutos",
    "x.nails-beauty": "Uñas, Cejas y Maquillaje", "l.nails-beauty": "Manicure, pedicure, uñas acrílicas, cejas con hilo y maquillaje — todo en una sola visita.", "i.nails-beauty.t": "Qué incluye", "i.nails-beauty.tes": "qué incluye", "n.nails-beauty.t": "Bueno saber", "n.nails-beauty": "Combina servicios en una visita — muchas clientas hacen sus uñas mientras procesa el color. Dinos al reservar y planeamos el tiempo.",
    "i.nails-beauty.0": "Manicure y pedicure clásicos",
    "i.nails-beauty.1": "Sets completos de acrílicas, rellenos y reparaciones",
    "i.nails-beauty.2": "Cejas con hilo y diseño de forma",
    "i.nails-beauty.3": "Maquillaje para eventos y ocasiones especiales",
    "i.nails-beauty.4": "Gran pared de colores — elige tu tono en persona"
  }
};

let lang = 'en', firstVisit = false;
try {
  const stored = localStorage.getItem('ni-lang');
  if (stored) { lang = stored; } else { firstVisit = true; }
} catch (e) {}

function applyLang(l) {
  lang = l;
  try { localStorage.setItem('ni-lang', l); } catch (e) {}
  document.documentElement.lang = l;
  document.getElementById('btnEn').classList.toggle('on', l === 'en');
  document.getElementById('btnEs').classList.toggle('on', l === 'es');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (T[l][k] !== undefined) el.textContent = T[l][k];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const k = el.getAttribute('data-i18n-html');
    if (T[l][k] !== undefined) el.innerHTML = T[l][k];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const k = el.getAttribute('data-i18n-ph');
    if (T[l][k] !== undefined) el.placeholder = T[l][k];
  });
  const sel = document.getElementById('f-service');
  if (sel) {
    const cur = sel.value;
    sel.innerHTML = T[l].services.map((s, i) =>
      '<option value="' + (i === 0 ? '' : s) + '"' + (s === cur ? ' selected' : '') + '>' + s + '</option>'
    ).join('');
  }
}

document.getElementById('btnEn').addEventListener('click', () => applyLang('en'));
document.getElementById('btnEs').addEventListener('click', () => applyLang('es'));
applyLang(lang);

// ===== First-visit language modal =====
if (firstVisit) {
  try { localStorage.removeItem('ni-lang'); } catch (e) {}
  const modal = document.createElement('div');
  modal.className = 'lang-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML =
    '<div class="lm-card">' +
      '<span class="lm-badge">New Image Hair Salon</span>' +
      '<div class="lm-brand">Welcome<br>Bienvenido</div>' +
      '<p class="lm-sub">Choose your language · Elige tu idioma</p>' +
      '<div class="lm-opts">' +
        '<button class="lm-opt" type="button" data-lang="en"><b>English</b><span>continue in English</span></button>' +
        '<button class="lm-opt" type="button" data-lang="es"><b>Español</b><span>continuar en español</span></button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);
  requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('show')));
  modal.querySelectorAll('.lm-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLang(btn.dataset.lang);
      modal.classList.remove('show');
      modal.classList.add('hide');
      setTimeout(() => modal.remove(), 450);
    });
  });
}

// ===== Dark / light theme =====
(function () {
  const root = document.documentElement;
  let theme = '';
  try { theme = localStorage.getItem('ni-theme') || ''; } catch (e) {}
  if (!theme) theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.dataset.theme = theme;
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = theme;
      try { localStorage.setItem('ni-theme', theme); } catch (e) {}
    });
  });
})();

// ===== Nav =====
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  })
);

// Header background on scroll
const nav = document.getElementById('nav');
function onScroll() {
  const past = window.scrollY > window.innerHeight - 120;
  nav.classList.toggle('scrolled', past);
  nav.classList.toggle('on-coral', !past);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Hero per-character stagger =====
(function(){
  const h1 = document.querySelector('.hero h1');
  if (!h1) return;
  h1.setAttribute('aria-label', h1.textContent.trim());
  let i = 0;
  function split(node){
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span');
          w.className = 'word'; w.setAttribute('aria-hidden', 'true');
          [...part].forEach(c => {
            const s = document.createElement('span');
            s.className = 'ch'; s.textContent = c; s.style.setProperty('--i', i++);
            w.appendChild(s);
          });
          frag.appendChild(w);
        });
        node.replaceChild(frag, n);
      } else if (n.nodeType === 1) split(n);
    });
  }
  split(h1);
})();

// ===== Nav link slide-up hover =====
document.querySelectorAll('.nav-links a').forEach(a => {
  const t = a.textContent;
  a.setAttribute('aria-label', t);
  a.innerHTML = '<span class="nl-wrap" aria-hidden="true"><span class="nl nl-a">' + t + '</span><span class="nl nl-b">' + t + '</span></span>';
});

// ===== Parallax (data-plx) =====
const plxEls = [...document.querySelectorAll('[data-plx]')];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (plxEls.length && !reduceMotion) {
  let ticking = false;
  function plx(){
    plxEls.forEach(el => {
      const r = el.getBoundingClientRect();
      const mid = r.top + r.height/2 - innerHeight/2;
      el.style.transform = 'translate3d(0,' + (mid * parseFloat(el.dataset.plx)).toFixed(1) + 'px,0)';
    });
    ticking = false;
  }
  addEventListener('scroll', () => { if(!ticking){ requestAnimationFrame(plx); ticking = true; } }, {passive:true});
  plx();
}

// ===== Scroll reveal =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

// ===== Booking form =====
const form = document.getElementById('bookForm');
const okBox = document.getElementById('formOk');
const SALON_EMAIL = 'lupizypaco@gmail.com';

if (form) {

function setErr(id, msg) { document.getElementById('e-' + id).textContent = msg; }

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const service = form.service.value;
  let valid = true;

  setErr('name', ''); setErr('phone', ''); setErr('service', '');
  if (!name) { setErr('name', T[lang].errName); valid = false; }
  if (!phone || !/^[+\d][\d\s\-()]{6,}$/.test(phone)) { setErr('phone', T[lang].errPhone); valid = false; }
  if (!service) { setErr('service', T[lang].errService); valid = false; }
  if (!valid) return;

  const subject = encodeURIComponent(T[lang].mailSubject + name);
  const body = encodeURIComponent(
    'Name/Nombre: ' + name +
    '\nPhone/Teléfono: ' + phone +
    '\nService/Servicio: ' + service +
    '\nDay/Time — Día/Hora: ' + (form.time.value.trim() || '—') +
    '\nNotes/Notas: ' + (form.message.value.trim() || '—')
  );
  window.location.href = 'mailto:' + SALON_EMAIL + '?subject=' + subject + '&body=' + body;
  okBox.classList.add('show');
  okBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
}
