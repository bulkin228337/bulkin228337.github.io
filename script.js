const PROJECTS = [
  {
    id: 'cafe',
    typeRu: 'Ростерия и пекарня, 4 страницы',
    typeEn: 'Roastery & Bakery, 4 pages',
    titleRu: 'Зерно & Соль',
    titleEn: 'Zerno & Sol',
    descRu: 'Многостраничный сайт обжарочного цеха и городской пекарни на Малой Бронной: утренний предзаказ кофе в первом экране, живое расписание печи, бистро-меню, подбор пачки с помолом и бронь столика по зонам.',
    descEn: 'Four-page specialty coffee roastery and sourdough bakery site: morning pre-order bar above the fold, live oven schedule, filterable menu, bean and custom grind finder, and zone-based table booking.',
    featuresRu: [
      'Четыре связанные страницы с общим подносом предзаказа в localStorage',
      'Живое расписание выкладки печи и выгрузки ростера Loring S15',
      'Подбор пачки 250 г по вкусу и способу заваривания с бесплатным помолом'
    ],
    featuresEn: [
      'Four interconnected pages sharing a persistent takeaway tray',
      'Live daily oven schedule and Loring S15 roast batch log',
      'Interactive 250g bean and grind selector for espresso, V60, or French press'
    ],
    stack: ['4-Page Architecture', 'Self-Hosted Literata', 'Golos Text', 'Netlify'],
    liveUrl: 'https://zerno-sol-roastery.netlify.app',
    domainLabel: 'zerno-sol-roastery.netlify.app',
    screenshot: './preview-cafe.png'
  },
  {
    id: 'pcstore',
    typeRu: 'Интернет-магазин электроники, 5 страниц',
    typeEn: 'PC Hardware E-Commerce, 5 pages',
    titleRu: 'HYPERCORE',
    titleEn: 'HYPERCORE',
    descRu: 'Полноценный интернет-магазин компьютерных комплектующих и кастомных системных блоков: каталог с фильтрами по бренду и цене, карточка товара с рассрочкой, конфигуратор ПК и корзина с промокодом.',
    descEn: 'Five-page PC hardware store featuring a filterable catalog, product spec sheets with installment calculator, an interactive PC configurator with socket and PSU checks, and checkout.',
    featuresRu: [
      'Пять связанных страниц: главная, каталог, карточка товара, конфигуратор и корзина',
      'Конфигуратор ПК с проверкой сокета AM5 / LGA1851, мощности БП и расчётом FPS',
      'Сквозная корзина, избранное и скидка 10% по промокоду HYPER10'
    ],
    featuresEn: [
      'Five pages sharing persistent Cart and Favorites state',
      'PC Builder with AM5 / LGA1851 socket filtering, wattage checks, and FPS estimates',
      'Catalog filtering, sorting, and HYPER10 promo code checkout'
    ],
    stack: ['5-Page Store', 'PC Configurator', 'URL Routing', 'Netlify'],
    liveUrl: 'https://hypercore-pc-store.netlify.app',
    domainLabel: 'hypercore-pc-store.netlify.app',
    screenshot: './preview-pc.jpg'
  },
  {
    id: 'cosmetology',
    typeRu: 'Онлайн-букинг клиники, 2 страницы',
    typeEn: 'Medical Cosmetology Booking, 2 pages',
    titleRu: 'LUMIÈRE',
    titleEn: 'LUMIÈRE',
    descRu: 'Сервис онлайн-записи к врачу-косметологу: экспресс-подбор протокола по состоянию кожи за 15 секунд, календарь свободных слотов на 10 дней вперёд, скидка первого визита и выгрузка события в календарь.',
    descEn: 'Aesthetic dermatology booking app with a 15-second skin-concern navigator, 10-day real-time slot calendar, first-visit discount calculation, and downloadable .ics calendar invites.',
    featuresRu: [
      'Интерактивный навигатор выбора процедуры с подстановкой в форму записи',
      'Живое расписание на 10 дней с автоматической блокировкой занятых слотов',
      'Генерация талона, скачивание .ics в календарь и раздел «Мои записи»'
    ],
    featuresEn: [
      'Skin-concern diagnostic navigator linked straight to the booking calendar',
      '10-day availability calendar blocking taken slots and closed days',
      'Instant booking ticket, .ics calendar export, and client appointments drawer'
    ],
    stack: ['Booking Calendar', 'ICS Generator', 'Responsive UI', 'Netlify'],
    liveUrl: 'https://lumiere-cosmetology-booking.netlify.app',
    domainLabel: 'lumiere-cosmetology-booking.netlify.app',
    screenshot: './preview-cosmetology.jpg'
  }
];

let lang = 'ru';
let lastFocusedBeforeModal = null;

const I18N = {
  ru: {
    status: 'Открыт к новым проектам',
    heroTitle: 'Делаю быстрые сайты, магазины и сервисы записи для бизнеса',
    heroSub: 'Проектирую структуру страниц, пишу понятные тексты и собираю адаптивные интерфейсы с публикацией в облаке.',
    btnProjects: 'Смотреть проекты',
    btnContact: 'Telegram @Casio_batman',
    projectsHeading: 'Опубликованные проекты',
    projectsSub: 'Три разных ниши и сценария пользователя. Каждый сайт развёрнут на Netlify и доступен для проверки с любого экрана.',
    approachHeading: 'Как я подхожу к задаче',
    contactHeading: 'Обсудим ваш следующий сайт',
    contactSub: 'Отвечаю в Telegram быстрее всего. Можно написать по новому проекту, доработке или сотрудничеству.',
    openLive: 'Открыть сайт',
    openPreview: 'Предпросмотр'
  },
  en: {
    status: 'Available for freelance and frontend projects',
    heroTitle: 'Building fast websites, stores, and booking apps for businesses',
    heroSub: 'I design information architecture, write clear product copy, and ship responsive web interfaces deployed to the cloud.',
    btnProjects: 'View projects',
    btnContact: 'Telegram @Casio_batman',
    projectsHeading: 'Published projects',
    projectsSub: 'Three distinct industries and user flows. Each site is live on Netlify and ready to inspect across screen sizes.',
    approachHeading: 'How I work',
    contactHeading: 'Let us discuss your next website',
    contactSub: 'Telegram is the fastest way to reach me for new builds, redesigns, or ongoing product work.',
    openLive: 'Open live site',
    openPreview: 'Preview'
  }
};

const CHECK_SVG = `<svg class="feature-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

function renderPortfolio() {
  const t = I18N[lang];
  document.getElementById('statusText').textContent = t.status;
  document.getElementById('heroTitle').textContent = t.heroTitle;
  document.getElementById('heroSub').textContent = t.heroSub;
  document.getElementById('btnProjects').textContent = t.btnProjects;
  document.getElementById('btnContact').textContent = t.btnContact;
  document.getElementById('projectsHeading').textContent = t.projectsHeading;
  document.getElementById('projectsSub').textContent = t.projectsSub;
  document.getElementById('approachHeading').textContent = t.approachHeading;
  document.getElementById('contactHeading').textContent = t.contactHeading;
  document.getElementById('contactSub').textContent = t.contactSub;
  document.getElementById('langSwitch').textContent = lang === 'ru' ? 'EN' : 'RU';

  const container = document.getElementById('projectsStack');
  container.innerHTML = PROJECTS.map((p, idx) => {
    const features = (lang === 'ru' ? p.featuresRu : p.featuresEn)
      .map(f => `<li>${CHECK_SVG}<span>${f}</span></li>`).join('');
    const tags = p.stack.map(s => `<span class="stack-tag">${s}</span>`).join('');
    const reversedClass = idx % 2 === 1 ? 'is-reversed' : '';

    return `
      <article class="case-spread ${reversedClass}">
        <a href="${p.liveUrl}" class="case-frame">
          <div class="browser-chrome">
            <div class="chrome-dots" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
            <span>${p.domainLabel}</span>
            <span>Netlify</span>
          </div>
          <div class="case-shot-wrap">
            <img src="${p.screenshot}" alt="${lang === 'ru' ? p.titleRu : p.titleEn}" loading="lazy" />
          </div>
        </a>

        <div>
          <div class="case-meta-label">${lang === 'ru' ? p.typeRu : p.typeEn}</div>
          <h3 class="case-title">${lang === 'ru' ? p.titleRu : p.titleEn}</h3>
          <p class="case-desc">${lang === 'ru' ? p.descRu : p.descEn}</p>
          <ul class="feature-list">${features}</ul>
          <div class="stack-tags">${tags}</div>
          <div class="case-actions">
            <a href="${p.liveUrl}" class="btn btn-primary">${t.openLive}</a>
            <button type="button" class="btn btn-outline" data-preview-url="${p.liveUrl}" data-preview-title="${lang === 'ru' ? p.titleRu : p.titleEn}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
              <span>${t.openPreview}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function setModalOpen(open) {
  const modal = document.getElementById('previewModal');
  const frame = document.getElementById('previewFrame');
  const header = document.getElementById('siteHeader');
  const main = document.getElementById('mainContent');
  const footer = document.getElementById('siteFooter');

  if (open) {
    lastFocusedBeforeModal = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    header?.setAttribute('inert', '');
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');
    document.getElementById('closePreviewBtn')?.focus();
  } else {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    header?.removeAttribute('inert');
    main?.removeAttribute('inert');
    footer?.removeAttribute('inert');
    frame.src = 'about:blank';
    lastFocusedBeforeModal?.focus();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderPortfolio();

  const host = window.location.hostname;
  if (host.endsWith('.github.io')) {
    const ghUser = host.replace('.github.io', '');
    const ghBtn = document.getElementById('githubProfileBtn');
    if (ghBtn) ghBtn.href = `https://github.com/${ghUser}`;
  }

  document.getElementById('langSwitch').addEventListener('click', () => {
    lang = lang === 'ru' ? 'en' : 'ru';
    renderPortfolio();
  });

  const frame = document.getElementById('previewFrame');
  const modalTitle = document.getElementById('previewModalTitle');
  const modalExt = document.getElementById('previewExternalLink');

  document.getElementById('projectsStack').addEventListener('click', e => {
    const btn = e.target.closest('[data-preview-url]');
    if (!btn) return;
    frame.src = btn.dataset.previewUrl;
    modalTitle.textContent = btn.dataset.previewTitle;
    modalExt.href = btn.dataset.previewUrl;
    setModalOpen(true);
  });

  document.getElementById('closePreviewBtn').addEventListener('click', () => setModalOpen(false));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.getElementById('previewModal').classList.contains('open')) {
      setModalOpen(false);
    }
  });

  document.querySelectorAll('.vp-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.vp-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      frame.style.width = btn.dataset.width;
    });
  });
});
