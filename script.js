const header = document.querySelector('[data-header]');
const nav = document.querySelector('[data-nav]');
const toggle = document.querySelector('[data-menu-toggle]');
const setHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 16);
setHeader();
window.addEventListener('scroll', setHeader, { passive: true });
toggle?.addEventListener('click', () => nav?.classList.toggle('is-open'));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

const models = {
  studio: {
    label: 'YUME Studio • 22m²',
    title: 'O essencial elevado ao máximo.',
    description: 'Uma unidade compacta para quem quer impacto visual, operação simples e experiência premium em metragem inteligente.',
    render: 'assets/model-studio.png',
    renderAlt: 'Render externo YUME Studio',
    plan: 'assets/cabana-suite-deck-22m.jpg',
    planAlt: 'Planta YUME Studio 22m²',
    features: [
      'Planta otimizada para hospedagens e terrenos menores.',
      'Deck integrado para ampliar a sensação de espaço.',
      'Ideal para operações com múltiplas unidades.'
    ]
  },
  '1d': {
    label: 'YUME 1D • 29m²',
    title: 'Mais espaço para transformar estadia em ritual.',
    description: 'A versão com presença ampliada: um dormitório, estar e cozinha integrados para uma experiência mais confortável, íntima e memorável.',
    render: 'assets/model-suite.png',
    renderAlt: 'Render externo YUME 1D',
    plan: 'assets/cabana-completa-deck-27m.jpg',
    planAlt: 'Planta YUME 1D 29m²',
    features: [
      'Um dormitório, com estar e cozinha integrados.',
      'Mais conforto para long stays, casal ou produto flagship.',
      'Percepção premium para tarifa e posicionamento superiores.'
    ]
  },
  '2d': {
    label: 'YUME 2D • 44m²',
    title: 'Dois dormitórios, a mesma leveza.',
    description: 'A maior YUME: dois dormitórios e uma sala ampla aberta para o deck, para receber família e amigos sem abrir mão de privacidade.',
    render: 'assets/carrossel-2d/yume-2d-01-externa.jpg',
    renderAlt: 'Render externo YUME 2D',
    plan: 'assets/cabana-dupla-44m.jpg',
    planAlt: 'Planta YUME 2D 44m²',
    features: [
      'Dormitório de casal e segundo dormitório com bancada de trabalho.',
      'Estar com lareira, jantar para quatro e cozinha com lavanderia.',
      'Deck frontal como extensão da sala, com opção de toldo.'
    ]
  }
};

const tabs = document.querySelectorAll('[data-model]');
const label = document.querySelector('[data-model-label]');
const title = document.querySelector('[data-model-title]');
const description = document.querySelector('[data-model-description]');
const features = document.querySelector('[data-model-features]');
const plan = document.querySelector('[data-model-plan]');

function selectModel(key) {
  const model = models[key];
  if (!model) return;
  activeModelKey = key;
  tabs.forEach(tab => {
    const active = tab.dataset.model === key;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  label.textContent = model.label;
  title.textContent = model.title;
  description.textContent = model.description;
  features.innerHTML = model.features.map(item => `<li>${item}</li>`).join('');
  plan.src = model.plan;
  plan.alt = model.planAlt;
  showCarouselSlide(0);
}

tabs.forEach(tab => tab.addEventListener('click', () => selectModel(tab.dataset.model)));

let activeModelKey = 'studio';

const carouselSlides = {
  studio: [
    {
      src: 'assets/carrossel-modelos/yume-carrossel-01-externa.jpg',
      alt: 'Vista externa YUME Studio 1',
      label: 'Imagem 01',
      title: 'Studio • parte externa'
    },
    {
      src: 'assets/carrossel-modelos/yume-carrossel-02-externa.jpg',
      alt: 'Vista externa YUME Studio 2',
      label: 'Imagem 02',
      title: 'Studio • parte externa'
    },
    {
      src: 'assets/carrossel-modelos/yume-carrossel-03-externa.jpg',
      alt: 'Vista externa YUME Studio 3',
      label: 'Imagem 03',
      title: 'Studio • parte externa'
    },
    {
      src: 'assets/carrossel-modelos/yume-carrossel-04-externa.jpg',
      alt: 'Vista externa YUME Studio 4',
      label: 'Imagem 04',
      title: 'Studio • parte externa'
    },
    {
      src: 'assets/carrossel-modelos/yume-carrossel-05-interna.jpg',
      alt: 'Vista externa YUME Studio 5',
      label: 'Imagem 05',
      title: 'Studio • parte externa'
    },
    {
      src: 'assets/carrossel-modelos/yume-carrossel-06-interna.jpg',
      alt: 'Interior YUME Studio 2',
      label: 'Imagem 06',
      title: 'Studio • interior'
    },
    {
      src: 'assets/carrossel-modelos/yume-carrossel-07-interna.jpg',
      alt: 'Interior YUME Studio 3',
      label: 'Imagem 07',
      title: 'Studio • interior'
    },
    {
      src: 'assets/carrossel-modelos/yume-carrossel-08-interna.jpg',
      alt: 'Interior YUME Studio 4',
      label: 'Imagem 08',
      title: 'Studio • interior'
    },
    {
      src: 'assets/carrossel-modelos/yume-carrossel-09-interna.jpg',
      alt: 'Interior YUME Studio 5',
      label: 'Imagem 09',
      title: 'Studio • interior'
    },
    {
      src: 'assets/carrossel-modelos/yume-carrossel-10-interna.jpg',
      alt: 'Interior YUME Studio 6',
      label: 'Imagem 10',
      title: 'Studio • interior'
    }
  ],
  '1d': [
    {
      src: 'assets/carrossel-suite-27m/yume-suite-01-externa.jpg',
      alt: 'Vista externa YUME 1D 29m² 1',
      label: 'Imagem 01',
      title: '1D 29m² • parte externa'
    },
    {
      src: 'assets/carrossel-suite-27m/yume-suite-02-externa.jpg',
      alt: 'Vista externa YUME 1D 29m² 2',
      label: 'Imagem 02',
      title: '1D 29m² • parte externa'
    },
    {
      src: 'assets/carrossel-suite-27m/yume-suite-03-externa.jpg',
      alt: 'Vista externa YUME 1D 29m² 3',
      label: 'Imagem 03',
      title: '1D 29m² • parte externa'
    },
    {
      src: 'assets/carrossel-suite-27m/yume-suite-04-externa.jpg',
      alt: 'Vista externa YUME 1D 29m² 4',
      label: 'Imagem 04',
      title: '1D 29m² • parte externa'
    },
    {
      src: 'assets/carrossel-suite-27m/yume-suite-05-interna.jpg',
      alt: 'Vista externa YUME 1D 29m² 5',
      label: 'Imagem 05',
      title: '1D 29m² • parte externa'
    },
    {
      src: 'assets/carrossel-suite-27m/yume-suite-06-interna.jpg',
      alt: 'Interior YUME 1D 29m² 2',
      label: 'Imagem 06',
      title: '1D 29m² • interior'
    },
    {
      src: 'assets/carrossel-suite-27m/yume-suite-07-interna.jpg',
      alt: 'Interior YUME 1D 29m² 3',
      label: 'Imagem 07',
      title: '1D 29m² • interior'
    },
    {
      src: 'assets/carrossel-suite-27m/yume-suite-08-interna.jpg',
      alt: 'Interior YUME 1D 29m² 4',
      label: 'Imagem 08',
      title: '1D 29m² • interior'
    },
    {
      src: 'assets/carrossel-suite-27m/yume-suite-09-interna.jpg',
      alt: 'Interior YUME 1D 29m² 5',
      label: 'Imagem 09',
      title: '1D 29m² • interior'
    },
    {
      src: 'assets/carrossel-suite-27m/yume-suite-10-interna.jpg',
      alt: 'Interior YUME 1D 29m² 6',
      label: 'Imagem 10',
      title: '1D 29m² • interior'
    },
    {
      src: 'assets/carrossel-suite-27m/yume-suite-11-extra.jpg',
      alt: 'YUME 1D 29m² imagem complementar 1',
      label: 'Imagem 11',
      title: '1D 29m² • detalhes'
    },
    {
      src: 'assets/carrossel-suite-27m/yume-suite-12-extra.jpg',
      alt: 'YUME 1D 29m² imagem complementar 2',
      label: 'Imagem 12',
      title: '1D 29m² • detalhes'
    },
    {
      src: 'assets/carrossel-suite-27m/yume-suite-13-extra.jpg',
      alt: 'YUME 1D 29m² imagem complementar 3',
      label: 'Imagem 13',
      title: '1D 29m² • detalhes'
    }
  ],
  '2d': [
    {
      src: 'assets/carrossel-2d/yume-2d-01-externa.jpg',
      alt: 'Vista externa YUME 2D 1',
      label: 'Imagem 01',
      title: '2D • parte externa'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-02-externa.jpg',
      alt: 'Vista externa YUME 2D 2',
      label: 'Imagem 02',
      title: '2D • parte externa'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-03-externa.jpg',
      alt: 'Vista externa YUME 2D 3',
      label: 'Imagem 03',
      title: '2D • parte externa'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-04-externa.jpg',
      alt: 'Vista externa YUME 2D 4',
      label: 'Imagem 04',
      title: '2D • parte externa'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-05-externa.jpg',
      alt: 'Vista externa YUME 2D 5',
      label: 'Imagem 05',
      title: '2D • parte externa'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-06-externa.jpg',
      alt: 'Vista externa YUME 2D 6',
      label: 'Imagem 06',
      title: '2D • parte externa'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-07-externa.jpg',
      alt: 'Vista externa YUME 2D 7',
      label: 'Imagem 07',
      title: '2D • parte externa'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-08-externa.jpg',
      alt: 'Vista externa YUME 2D 8',
      label: 'Imagem 08',
      title: '2D • parte externa'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-09-interna.jpg',
      alt: 'YUME 2D: sala integrada',
      label: 'Imagem 09',
      title: '2D • sala integrada'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-10-interna.jpg',
      alt: 'YUME 2D: estar e jantar',
      label: 'Imagem 10',
      title: '2D • estar e jantar'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-11-interna.jpg',
      alt: 'YUME 2D: estar com lareira',
      label: 'Imagem 11',
      title: '2D • estar com lareira'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-12-interna.jpg',
      alt: 'YUME 2D: cozinha e lavanderia',
      label: 'Imagem 12',
      title: '2D • cozinha e lavanderia'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-13-interna.jpg',
      alt: 'YUME 2D: dormitório de casal',
      label: 'Imagem 13',
      title: '2D • dormitório de casal'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-14-interna.jpg',
      alt: 'YUME 2D: dormitório de casal com TV',
      label: 'Imagem 14',
      title: '2D • dormitório de casal com TV'
    },
    {
      src: 'assets/carrossel-2d/yume-2d-15-interna.jpg',
      alt: 'YUME 2D: segundo dormitório',
      label: 'Imagem 15',
      title: '2D • segundo dormitório'
    }
  ]
};

const carousel = document.querySelector('[data-model-carousel]');
const carouselImage = document.querySelector('[data-carousel-image]');
const carouselLabel = document.querySelector('[data-carousel-label]');
const carouselTitle = document.querySelector('[data-carousel-title]');
const carouselPrev = document.querySelector('[data-carousel-prev]');
const carouselNext = document.querySelector('[data-carousel-next]');
const carouselDots = document.querySelector('[data-carousel-dots]');
let carouselIndex = 0;

function getActiveCarouselSlides() {
  return carouselSlides[activeModelKey] || carouselSlides.studio;
}

function renderCarouselDots() {
  if (!carouselDots) return;
  const slides = getActiveCarouselSlides();
  carouselDots.innerHTML = slides.map((slide, index) => (
    `<button class="carousel-dot${index === carouselIndex ? ' active' : ''}" type="button" aria-label="Mostrar ${slide.label}" data-carousel-dot="${index}"></button>`
  )).join('');
}

function showCarouselSlide(index) {
  const slides = getActiveCarouselSlides();
  if (!carouselImage || !slides.length) return;
  carouselIndex = (index + slides.length) % slides.length;
  const slide = slides[carouselIndex];
  carousel?.classList.add('is-changing');
  window.setTimeout(() => carousel?.classList.remove('is-changing'), 260);
  carouselImage.src = slide.src;
  carouselImage.alt = slide.alt;
  if (carouselLabel) carouselLabel.textContent = slide.label;
  if (carouselTitle) carouselTitle.textContent = slide.title;
  renderCarouselDots();
}

carouselPrev?.addEventListener('click', () => showCarouselSlide(carouselIndex - 1));
carouselNext?.addEventListener('click', () => showCarouselSlide(carouselIndex + 1));
carouselDots?.addEventListener('click', event => {
  const dot = event.target.closest('[data-carousel-dot]');
  if (!dot) return;
  showCarouselSlide(Number(dot.dataset.carouselDot));
});
carousel?.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showCarouselSlide(carouselIndex - 1);
  if (event.key === 'ArrowRight') showCarouselSlide(carouselIndex + 1);
});
showCarouselSlide(0);

// Galeria: no celular as fotos passam para o lado; as marcas mostram e escolhem a foto.
const gallery = document.querySelector('[data-gallery]');
const galleryDots = document.querySelector('[data-gallery-dots]');

if (gallery && galleryDots) {
  const photos = [...gallery.querySelectorAll('img')];
  const dots = photos.map((photo, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'gallery-dot';
    dot.setAttribute('aria-label', `Mostrar foto ${index + 1} de ${photos.length}`);
    dot.addEventListener('click', () => {
      gallery.scrollTo({ left: photo.offsetLeft - photos[0].offsetLeft, behavior: 'smooth' });
    });
    return dot;
  });
  galleryDots.append(...dots);

  const updateGalleryDots = () => {
    const end = gallery.scrollWidth - gallery.clientWidth;
    const positions = photos.map(photo => Math.min(photo.offsetLeft - photos[0].offsetLeft, end));
    const distances = positions.map(position => Math.abs(position - gallery.scrollLeft));
    // Em telas largas as últimas fotos cabem juntas no fim: vale a última.
    const current = distances.lastIndexOf(Math.min(...distances));
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === current);
      if (index === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };
  gallery.addEventListener('scroll', updateGalleryDots, { passive: true });
  window.addEventListener('resize', updateGalleryDots);
  updateGalleryDots();
}

const contactForm = document.querySelector('[data-contact-form]');
const contactStatus = document.querySelector('[data-contact-status]');

function showContactStatus(message, isError = false) {
  if (!contactStatus) return;
  contactStatus.textContent = message;
  contactStatus.classList.toggle('is-error', isError);
}

async function sendContact(fields, accessKey) {
  const response = await fetch(contactForm.action, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...fields, access_key: accessKey }),
    signal: AbortSignal.timeout(30000)
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(result.message);
}

// Aviso extra para a equipe. Não muda a resposta ao visitante, que depende só do Web3Forms.
function sendNotice(fields) {
  const url = contactForm.dataset.noticeUrl;
  if (!url) return;
  fetch(url, { method: 'POST', body: new URLSearchParams(fields), keepalive: true })
    .catch(error => console.error('Falha ao avisar a equipe:', error));
}

// Links com data-interest já deixam a opção escolhida no campo Interesse.
document.querySelectorAll('[data-interest]').forEach(link => {
  link.addEventListener('click', () => {
    if (contactForm) contactForm.elements.interesse.value = link.dataset.interest;
  });
});

contactForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const button = contactForm.querySelector('button[type="submit"]');
  const buttonText = button.textContent;
  const data = new FormData(contactForm);
  const fields = Object.fromEntries(data);
  button.disabled = true;
  button.textContent = 'Enviando...';
  showContactStatus('');
  sendNotice(fields);
  const results = await Promise.allSettled(data.getAll('access_key').map(key => sendContact(fields, key)));
  results.filter(result => result.status === 'rejected')
    .forEach(result => console.error('Falha ao enviar o formulário:', result.reason));
  // Basta um destinatário receber: pedir para reenviar duplicaria o contato.
  if (results.some(result => result.status === 'fulfilled')) {
    contactForm.reset();
    showContactStatus('Recebemos seu interesse. Nossa equipe entrará em contato em breve.');
  } else {
    showContactStatus('Não foi possível enviar agora. Tente novamente em alguns minutos.', true);
  }
  button.disabled = false;
  button.textContent = buttonText;
});
