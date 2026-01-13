const CatalogData = {
  products: typeof PRODUCTS !== "undefined" ? PRODUCTS : [],
  categories: {
    rings: "Кольца",
    earrings: "Серьги",
    pendants: "Подвески",
    chains: "Цепи",
    bracelets: "Браслеты",
    sets: "Комплекты"
  },
  metalLabels: {
    gold: "Золото",
    silver: "Серебро"
  },
  insertLabels: {
    diamond: "Бриллиант",
    zirconia: "Фианит",
    none: "Без вставки"
  },
  formatPrice(value) {
    const num = Number(value) || 0;
    return `${num.toLocaleString("ru-RU")} ₸`;
  },
  resolveImage(url) {
    if (!url) return "placeholder.svg";
    return url.startsWith("/") ? url.slice(1) : url;
  },
  getById(id) {
    return this.products.find((product) => String(product.id) === String(id));
  },
  getBySlug(slug) {
    return this.products.find((product) => product.slug === slug);
  }
};
