const PROJECTS = [
  {
    id: 'cafe',
    typeRu: '01 · МНОГОСТРАНИЧНЫЙ САЙТ РОСТЕРИИ И БИСТРО · 4 СТРАНИЦЫ',
    typeEn: '01 · ROASTERY & BAKERY MULTI-PAGE SITE · 4 PAGES',
    titleRu: 'ЗЕРНО & СОЛЬ — Ростерия, пекарня на закваске и бистро',
    titleEn: 'ZERNO & SOL — Specialty Roastery, Bakery & Bistro',
    descRu: 'Четырёхстраничный сайт открытого обжарочного цеха и городской пекарни в хвойно-минеральной газетной эстетике: живое расписание печи, бистро-ведомость меню, подбор зерна с помолом и бронь по зонам зала.',
    descEn: 'Four-page specialty coffee roastery and sourdough bakery site in a forest-pine & limestone broadsheet design system: live oven schedule, typographic menu ledger, bean & grind selector, and zone-based table booking.',
    featuresRu: [
      '4 связанные страницы: Главная с быстрым утренним предзаказом, Меню и предзаказ, Ростерия и зерно, Зал и бронь',
      'Живое расписание печи и ростера Loring S15 + подбор пачки зерна 250 г с выбором помола под рожок, воронку или турку',
      'Сквозной поднос предзаказа между страницами и выбор посадочной зоны зала с сохранением активной брони'
    ],
    featuresEn: [
      '4-page site architecture: Home with quick pickup bar, Menu Ledger, Roastery & Grind Finder, and Hall Booking',
      'Live daily oven & Loring roaster timetable plus 250g bean selector with custom grind options',
      'Cross-page persistent takeaway tray and interactive dining zone reservation'
    ],
    stack: ['4-Page Site Architecture', 'Broadsheet Design System', 'Bitter & Golos Text', 'Grind & Tray State', 'Netlify CDN'],
    liveUrl: 'https://zerno-sol-roastery.netlify.app',
    domainLabel: 'zerno-sol-roastery.netlify.app',
    screenshot: './preview-cafe.png'
  },
  {
    id: 'pcstore',
    typeRu: '02 · МНОГОСТРАНИЧНЫЙ E-COMMERCE · 5 СТРАНИЦ',
    typeEn: '02 · MULTI-PAGE E-COMMERCE · 5 PAGES',
    titleRu: 'HYPERCORE — Интернет-магазин компьютерных товаров и ПК',
    titleEn: 'HYPERCORE — PC Hardware & Custom Rigs Store',
    descRu: 'Полноценный многостраничный онлайн-магазин компьютерного железа: главная витрина, каталог с фильтрацией и сортировкой, детальная карточка товара, интерактивный конфигуратор ПК и корзина с промокодами.',
    descEn: 'Full 5-page PC hardware store featuring a filterable catalog, detailed product specs & installment calculator, an interactive PC Builder with socket/wattage checks & live FPS benchmarks, and checkout.',
    featuresRu: [
      '5 связанных страниц: Главная, Каталог, Карточка товара, Конфигуратор ПК и Корзина',
      'Конфигуратор системного блока с автофильтрацией сокета (AM5 / LGA1851), расчётом БП и FPS в 3 играх',
      'Сквозная корзина, избранное, поиск и активация скидки 10% по промокоду HYPER10'
    ],
    featuresEn: [
      '5 interconnected pages sharing persistent Cart & Favorites state',
      'Smart PC Configurator with automatic socket compatibility, PSU wattage & QHD/4K FPS estimator',
      'Catalog brand/price filters, sorting, and HYPER10 promo code checkout'
    ],
    stack: ['Multi-Page Architecture', 'URL Params Routing', 'PC Builder Engine', 'E-Commerce UX', 'Netlify'],
    liveUrl: 'https://hypercore-pc-store.netlify.app',
    domainLabel: 'hypercore-pc-store.netlify.app',
    screenshot: './preview-pc.jpg'
  },
  {
    id: 'cosmetology',
    typeRu: '03 · ОНЛАЙН-БУКИНГ И РАСПИСАНИЕ · MEDTECH',
    typeEn: '03 · APPOINTMENT BOOKING SYSTEM · MEDTECH',
    titleRu: 'LUMIÈRE — Запись к врачу-косметологу и дерматологу',
    titleEn: 'LUMIÈRE — Aesthetic Dermatology Booking Platform',
    descRu: 'Сервис онлайн-записи в клинику эстетической косметологии с экспресс-подбором процедуры по состоянию кожи, живым календарём слотов, расчётом скидки первого визита и генерацией файла для календаря.',
    descEn: 'Quiet-luxury medical cosmetology booking web app with a 15-second skin concern diagnostic quiz, real-time appointment slot calendar, first-visit discount calculation, and .ics calendar export.',
    featuresRu: [
      'Интерактивный навигатор выбора медицинского протокола под задачу кожи пациента',
      'Живое расписание на 10 дней вперёд с блокировкой занятых слотов и выходных дней',
      'Генерация электронного талона, выгрузка напоминания .ics в календарь и кабинет «Мои записи»'
    ],
    featuresEn: [
      'Interactive skin-concern quiz linked directly to the booking calendar',
      'Real-time slot availability with automatic conflict blocking',
      'Instant booking pass with downloadable .ics invite and client appointments cabinet'
    ],
    stack: ['Smart Calendar UI', 'ICS File Generator', 'Responsive Luxury UI', 'Zero Dependencies', 'Netlify'],
    liveUrl: 'https://lumiere-cosmetology-booking.netlify.app',
    domainLabel: 'lumiere-cosmetology-booking.netlify.app',
    screenshot: './preview-cosmetology.jpg'
  }
];

let lang = 'ru';

const I18N = {
  ru: {
    status: 'Открыт к проектам и сотрудничеству',
    heroTitle: 'Создаю быстрые, продуманные <span class="gradient-text">веб-сайты, магазины и букинг-системы</span> под ключ',
    heroSub: 'Портфолио веб-разработчика Сергея Бурлакова. Чистая архитектура без лишних зависимостей, адаптивный интерфейс, продуманные пользовательские сценарии и мгновенный продакшн-деплой.',
    btnProjects: 'Смотреть живые проекты ↓',
    btnContact: 'Связаться со мной',
    projectsHeading: 'Избранные продакшн-проекты (Live на Netlify)',
    openLive: 'Открыть сайт на Netlify ↗',
    openPreview: 'Интерактивное превью'
  },
  en: {
    status: 'Available for freelance & frontend roles',
    heroTitle: 'Building fast, conversion-focused <span class="gradient-text">landing pages, e-commerce & booking apps</span>',
    heroSub: 'Web Developer portfolio of Sergey Burlakov. Clean zero-bloat frontend architecture, responsive design systems, rich client-side state, and atomic cloud deployments.',
    btnProjects: 'Explore Live Projects ↓',
    btnContact: 'Get in Touch',
    projectsHeading: 'Featured Production Projects (Hosted on Netlify)',
    openLive: 'Open Live on Netlify ↗',
    openPreview: 'Interactive Preview'
  }
};

function renderPortfolio() {
  const t = I18N[lang];
  document.getElementById('statusText').textContent = t.status;
  document.getElementById('heroTitle').innerHTML = t.heroTitle;
  document.getElementById('heroSub').textContent = t.heroSub;
  document.getElementById('btnProjects').textContent = t.btnProjects;
  document.getElementById('btnContact').textContent = t.btnContact;
  document.getElementById('projectsHeading').textContent = t.projectsHeading;
  document.getElementById('langSwitch').textContent = lang === 'ru' ? 'EN' : 'RU';

  const container = document.getElementById('projectsStack');
  container.innerHTML = PROJECTS.map(p => {
    const features = (lang === 'ru' ? p.featuresRu : p.featuresEn)
      .map(f => `<li>${f}</li>`).join('');
    const tags = p.stack.map(s => `<span class="stack-tag">${s}</span>`).join('');

    return `
      <article class="case-card">
        <div class="case-preview">
          <div class="browser-bar">
            <div class="dots">
              <i style="background:#ef4444"></i>
              <i style="background:#f59e0b"></i>
              <i style="background:#10b981"></i>
            </div>
            <span>https://${p.domainLabel}</span>
            <span>LIVE</span>
          </div>
          <a href="${p.liveUrl}">
            <img src="${p.screenshot}" alt="${lang === 'ru' ? p.titleRu : p.titleEn}" loading="lazy" />
          </a>
        </div>

        <div>
          <span class="case-type">${lang === 'ru' ? p.typeRu : p.typeEn}</span>
          <h3 class="case-title">${lang === 'ru' ? p.titleRu : p.titleEn}</h3>
          <p class="case-desc">${lang === 'ru' ? p.descRu : p.descEn}</p>
          <ul class="feature-list">${features}</ul>
          <div class="stack-tags">${tags}</div>
          <div class="case-actions">
            <a href="${p.liveUrl}" class="btn btn-primary">${t.openLive}</a>
            <button type="button" class="btn btn-ghost" data-preview-url="${p.liveUrl}" data-preview-title="${lang === 'ru' ? p.titleRu : p.titleEn}">
              🖥 ${t.openPreview}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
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

  // Interactive viewport preview modal
  const modal = document.getElementById('previewModal');
  const frame = document.getElementById('previewFrame');
  const modalTitle = document.getElementById('previewModalTitle');
  const modalExt = document.getElementById('previewExternalLink');

  document.getElementById('projectsStack').addEventListener('click', e => {
    const btn = e.target.closest('[data-preview-url]');
    if (!btn) return;
    frame.src = btn.dataset.previewUrl;
    modalTitle.textContent = btn.dataset.previewTitle;
    modalExt.href = btn.dataset.previewUrl;
    modal.classList.add('open');
  });

  document.getElementById('closePreviewBtn').addEventListener('click', () => {
    modal.classList.remove('open');
    frame.src = 'about:blank';
  });

  document.querySelectorAll('.vp-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.vp-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      frame.style.width = btn.dataset.width;
    });
  });
});
