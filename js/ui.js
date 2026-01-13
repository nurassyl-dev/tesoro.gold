function productCardHtml(product) {
  const isNew = Boolean(product.isNew);
  const isSale = Boolean(product.isSale || product.oldPrice);
  const image = CatalogData.resolveImage(product.images && product.images[0]);
  const favs = typeof Storage !== "undefined" ? Storage.getFavs() : [];
  const isFav = favs.some((favId) => String(favId) === String(product.id));
  const baseFavClass = "w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-all duration-300";
  const favClass = isFav
    ? `${baseFavClass} bg-primary text-primary-foreground`
    : `${baseFavClass} bg-background/80 hover:bg-background`;

  return `
    <a href="product.html?slug=${product.slug}" class="group block reveal" data-product-link="${product.id}">
      <div class="product-card">
        <div class="relative aspect-square bg-gradient-to-br from-secondary to-muted overflow-hidden">
          <div class="absolute inset-0 bg-gradient-champagne opacity-30"></div>
          <img src="${image}" alt="${product.name}" class="w-full h-full object-cover" />
          <div class="absolute top-4 left-4 flex flex-col gap-2 z-10">
            ${isNew ? '<span class="badge-new">Новинка</span>' : ""}
            ${isSale ? '<span class="badge-sale">Скидка</span>' : ""}
          </div>
          <div class="absolute top-4 right-4 flex flex-col gap-2 z-10">
            <button class="${favClass}" type="button" data-action="fav" data-id="${product.id}" aria-label="В избранное">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 21s-7-4.6-9.2-8.6C1.2 9 3.3 6 6.7 6c1.8 0 3.4.9 4.3 2.3C11.9 6.9 13.5 6 15.3 6c3.4 0 5.5 3 3.9 6.4C19 16.4 12 21 12 21z"></path>
              </svg>
            </button>
          </div>
          <div class="absolute bottom-0 left-0 right-0 p-4 z-10 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
            <button class="w-full py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 bg-primary text-primary-foreground hover:shadow-gold" type="button" data-action="cart" data-id="${product.id}">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 7h14v14H6z"></path>
                <path d="M9 7V5a3 3 0 0 1 6 0v2"></path>
              </svg>
              В корзину
            </button>
          </div>
        </div>
        <div class="p-4 space-y-2">
          <h3 class="font-medium text-sm line-clamp-1 group-hover:text-primary transition-colors">${product.name}</h3>
          <div class="flex items-baseline gap-2">
            <span class="font-serif text-lg font-semibold">${CatalogData.formatPrice(product.price)}</span>
            ${product.oldPrice ? `<span class="text-sm text-muted-foreground line-through">${CatalogData.formatPrice(product.oldPrice)}</span>` : ""}
          </div>
        </div>
      </div>
    </a>
  `;
}

function renderProductGrid(container, products) {
  if (!container) return;
  container.innerHTML = products.map(productCardHtml).join("");
  const cards = Array.from(container.querySelectorAll(".reveal"));
  if (cards.length) {
    requestAnimationFrame(() => {
      cards.forEach((card, index) => {
        card.style.transitionDelay = `${Math.min(index * 0.04, 0.3)}s`;
        card.classList.add("visible");
        card.dataset.revealObserved = "true";
      });
    });
  }
  if (typeof initReveal === "function") {
    initReveal();
  }
}

function attachProductCardHandlers(container) {
  if (!container) return;
  container.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const button = target.closest("button[data-action]");
    if (!button) return;

    event.preventDefault();
    event.stopPropagation();

    const action = button.getAttribute("data-action");
    const id = button.getAttribute("data-id");
    if (!id) return;

    if (action === "cart") {
      const cart = Storage.getCart();
      const existing = cart.find((item) => String(item.id) === String(id));
      if (existing) {
        existing.qty = (existing.qty || 1) + 1;
      } else {
        cart.push({ id, qty: 1 });
      }
      Storage.setCart(cart);
      updateBadges();
      container.dispatchEvent(new CustomEvent("product:cart-add", { detail: { id } }));
    }

    if (action === "fav") {
      const favs = Storage.getFavs();
      const idx = favs.findIndex((favId) => String(favId) === String(id));
      if (idx >= 0) {
        favs.splice(idx, 1);
      } else {
        favs.push(id);
      }
      Storage.setFavs(favs);
      updateBadges();
      const isFav = idx < 0;
      button.classList.toggle("bg-primary", isFav);
      button.classList.toggle("text-primary-foreground", isFav);
      button.classList.toggle("bg-background/80", !isFav);
      button.classList.toggle("hover:bg-background", !isFav);
      const icon = button.querySelector("svg");
      if (icon) {
        icon.setAttribute("fill", isFav ? "currentColor" : "none");
      }
      container.dispatchEvent(new CustomEvent("product:fav-toggle", { detail: { id, isFav } }));
    }
  });
}
