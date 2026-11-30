const PROJECTS = [
  {
    id: 'cafe',
    typeRu: '01 · КОММЕРЧЕСКИЙ ЛЕНДИНГ · HORECA',
    typeEn: '01 · COMMERCIAL LANDING PAGE · HORECA',
    titleRu: 'ЗЕРНО & СОЛЬ — Ремесленная кофейня и пекарня',
    titleEn: 'ZERNO & SOL — Artisan Roastery & Bakery',
    descRu: 'Атмосферный одностраничный сайт спешелти-кофейни собственной обжарки с интерактивной фильтрацией меню, кофейным сомелье подбора зерна, корзиной предзаказа без очереди и бронированием столика.',
    descEn: 'Editorial landing page for an artisan roastery & sourdough bistro featuring live menu filtering, an interactive coffee bean sommelier, takeaway pre-order drawer, and table reservations.',
    featuresRu: [
      'Фильтрация 16 позиций меню по категориям и диетическим тегам (Веган / Хит / Сезон)',
      'Интерактивный подборщик свежеобжаренного зерна со шкалами кислотности и плотности',
      'Предзаказ напитков и выпечки «С собой» ко времени + онлайн-бронь столика в зале'
    ],
    featuresEn: [
      'Dynamic menu filtering across categories and dietary badges',
      'Interactive coffee bean sommelier with flavor profile bars',
      'Takeaway pre-order drawer and instant table booking widget'
    ],
    stack: ['HTML5', 'CSS3 Custom Design', 'Vanilla JS', 'LocalStorage State', 'Netlify CDN'],
    liveUrl: 'https://zerno-sol-roastery.netlify.app',
    domainLabel: 'zerno-sol-roastery.netlify.app',
    sourceDir: './01-cafe-landing-source.zip',
    screenshot: './preview-cafe.jpg'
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
    sourceDir: './02-pc-store-source.zip',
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
    sourceDir: './03-cosmetology-booking-source.zip',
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
    openPreview: 'Интерактивное превью',
    openLocalCopy: '📦 Исходники (.zip)'
  },
  en: {
    status: 'Available for freelance & frontend roles',
    heroTitle: 'Building fast, conversion-focused <span class="gradient-text">landing pages, e-commerce & booking apps</span>',
    heroSub: 'Web Developer portfolio of Sergey Burlakov. Clean zero-bloat frontend architecture, responsive design systems, rich client-side state, and atomic cloud deployments.',
    btnProjects: 'Explore Live Projects ↓',
    btnContact: 'Get in Touch',
    projectsHeading: 'Featured Production Projects (Hosted on Netlify)',
    openLive: 'Open Live on Netlify ↗',
    openPreview: 'Interactive Preview',
    openLocalCopy: '📦 Source (.zip)'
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
          <a href="${p.liveUrl}" target="_blank" rel="noopener">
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
            <a href="${p.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary">${t.openLive}</a>
            <button type="button" class="btn btn-ghost" data-preview-url="${p.liveUrl}" data-preview-title="${lang === 'ru' ? p.titleRu : p.titleEn}">
              🖥 ${t.openPreview}
            </button>
            <a href="${p.sourceDir}" class="btn btn-ghost">${t.openLocalCopy}</a>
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
