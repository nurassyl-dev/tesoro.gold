const REVIEWS = [
  {
    text: "Заказывала кольцо Aurora — невероятно нежное. Доставка пришла быстро, упаковка очень красивая.",
    name: "Айгерим К.",
    city: "Алматы"
  },
  {
    text: "Серьги Cascade Gold смотрятся очень дорого, вживую ещё красивее, чем на фото.",
    name: "Дана М.",
    city: "Астана"
  },
  {
    text: "Покупал обручальные кольца. Качество отличное, консультант помог подобрать размер.",
    name: "Арман Т.",
    city: "Шымкент"
  },
  {
    text: "Отличный выбор украшений. Заказала комплект Luna Silver — очень довольна качеством.",
    name: "Мадина С.",
    city: "Караганда"
  },
  {
    text: "Прекрасный сервис! Консультант помогла подобрать идеальный подарок для мамы.",
    name: "Жанар Б.",
    city: "Актобе"
  },
  {
    text: "Качество золота отличное, соответствует описанию. Буду заказывать ещё!",
    name: "Нургуль А.",
    city: "Атырау"
  }
];

function reviewCardHtml(review) {
  const initial = review.name.trim().charAt(0);
  return `
    <div class="bg-card p-6 rounded-2xl shadow-card flex flex-col justify-between min-h-[200px] reveal">
      <p class="text-muted-foreground text-sm leading-relaxed mb-6">"${review.text}"</p>
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary font-medium">${initial}</div>
        <div>
          <div class="font-medium">${review.name}</div>
          <div class="text-sm text-muted-foreground">${review.city}</div>
        </div>
      </div>
    </div>
  `;
}

function getReviewsPerPage() {
  return window.innerWidth >= 768 ? 3 : 1;
}

function initReviewsSlider() {
  const track = document.getElementById("reviewsTrack");
  const prev = document.getElementById("reviewsPrev");
  const next = document.getElementById("reviewsNext");
  const dots = document.getElementById("reviewsDots");

  if (!track || !prev || !next || !dots) return;

  let perPage = getReviewsPerPage();
  let pageIndex = 0;
  let autoTimer = null;

  const pageCount = () => Math.max(1, Math.ceil(REVIEWS.length / perPage));

  const renderDots = () => {
    const total = pageCount();
    dots.innerHTML = Array.from({ length: total }, (_, idx) => {
      const active = idx === pageIndex;
      const base = "rounded-full transition-all duration-300";
      const classes = active
        ? `${base} w-8 h-2 bg-primary`
        : `${base} w-2 h-2 bg-border`;
      return `<button class="${classes}" data-index="${idx}" aria-label="Перейти к отзыву ${idx + 1}"></button>`;
    }).join("");
  };

  const renderPage = () => {
    const start = pageIndex * perPage;
    const items = REVIEWS.slice(start, start + perPage);
    track.innerHTML = items.map(reviewCardHtml).join("");
    renderDots();
    if (typeof initReveal === "function") {
      initReveal();
    }
  };

  const goTo = (index) => {
    const total = pageCount();
    pageIndex = (index + total) % total;
    renderPage();
  };

  const resetAuto = () => {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(pageIndex + 1), 5000);
  };

  prev.addEventListener("click", () => {
    goTo(pageIndex - 1);
    resetAuto();
  });
  next.addEventListener("click", () => {
    goTo(pageIndex + 1);
    resetAuto();
  });
  dots.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest("button[data-index]");
    if (!button) return;
    const index = Number(button.getAttribute("data-index"));
    if (Number.isNaN(index)) return;
    goTo(index);
    resetAuto();
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const nextPerPage = getReviewsPerPage();
      if (nextPerPage !== perPage) {
        perPage = nextPerPage;
        pageIndex = 0;
        renderPage();
      }
    }, 150);
  });

  renderPage();
  resetAuto();
}

function renderBestSellers() {
  const grid = document.getElementById("bestSellersGrid");
  if (!grid) return;
  if (!window.CatalogData || !Array.isArray(CatalogData.products)) return;
  if (typeof renderProductGrid !== "function" || typeof attachProductCardHandlers !== "function") return;
  const items = CatalogData.products.slice(0, 8);
  renderProductGrid(grid, items);
  attachProductCardHandlers(grid);
}

const runHome = () => {
  renderBestSellers();
  initReviewsSlider();
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", runHome);
} else {
  runHome();
}
