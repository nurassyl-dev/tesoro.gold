function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function updateFavoriteButton(button, isFav) {
  if (!button) return;
  button.classList.toggle("border-primary", isFav);
  button.classList.toggle("text-primary", isFav);
  const icon = button.querySelector("svg");
  if (icon) {
    icon.setAttribute("fill", isFav ? "currentColor" : "none");
  }
}

function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  const id = params.get("id");

  const product = slug ? CatalogData.getBySlug(slug) : id ? CatalogData.getById(id) : null;

  if (!product) {
    setText("productBreadcrumb", "Товар не найден");
    const detail = document.getElementById("productDetail");
    if (detail) {
      detail.innerHTML = '<div class="lg:col-span-2 text-center py-24 text-muted-foreground">Товар не найден.</div>';
    }
    const related = document.getElementById("relatedGrid");
    if (related) related.innerHTML = "";
    return;
  }

  document.title = `${product.name} — TESTORO.gold`;

  const imageEl = document.getElementById("productImage");
  if (imageEl) {
    imageEl.src = CatalogData.resolveImage(product.images && product.images[0]);
    imageEl.alt = product.name;
  }

  setText("productBreadcrumb", product.name);
  setText("productTitle", product.name);
  setText("productPrice", CatalogData.formatPrice(product.price));
  setText("productMetal", CatalogData.metalLabels[product.metal] || product.metal);
  setText("productPurity", `${product.purity} проба`);
  setText("productInsert", CatalogData.insertLabels[product.insert] || product.insert);
  setText("productDescription", product.description || "");

  const oldPriceEl = document.getElementById("productOldPrice");
  if (oldPriceEl) {
    if (product.oldPrice) {
      oldPriceEl.textContent = CatalogData.formatPrice(product.oldPrice);
      oldPriceEl.classList.remove("hidden");
    } else {
      oldPriceEl.classList.add("hidden");
    }
  }

  const badgesEl = document.getElementById("productBadges");
  if (badgesEl) {
    badgesEl.innerHTML = [
      product.isNew ? '<span class="badge-new">Новинка</span>' : "",
      product.isSale ? '<span class="badge-sale">Скидка</span>' : ""
    ].join("");
  }

  const specsEl = document.getElementById("productSpecs");
  if (specsEl) {
    const entries = Object.entries(product.characteristics || {});
    specsEl.innerHTML = entries
      .map(([key, value]) => `
        <div class="flex justify-between">
          <dt class="text-muted-foreground">${key}</dt>
          <dd>${value}</dd>
        </div>
      `)
      .join("");
  }

  let selectedSize = null;
  const sizesWrapper = document.getElementById("productSizes");
  const sizesList = document.getElementById("productSizesList");

  if (sizesWrapper && sizesList && product.sizes && product.sizes.length) {
    sizesWrapper.classList.remove("hidden");
    selectedSize = product.sizes[0];
    sizesList.innerHTML = product.sizes
      .map((size) => `<button class="w-12 h-12 rounded-xl border transition-all" type="button" data-size="${size}">${size}</button>`)
      .join("");

    const updateSizesUI = () => {
      sizesList.querySelectorAll("button[data-size]").forEach((button) => {
        const size = Number(button.getAttribute("data-size"));
        const isActive = size === selectedSize;
        button.classList.toggle("border-primary", isActive);
        button.classList.toggle("bg-primary", isActive);
        button.classList.toggle("text-primary-foreground", isActive);
        button.classList.toggle("border-border", !isActive);
      });
    };

    updateSizesUI();
    sizesList.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest("button[data-size]");
      if (!button) return;
      selectedSize = Number(button.getAttribute("data-size"));
      updateSizesUI();
    });
  }

  let qty = 1;
  const qtyValue = document.getElementById("qtyValue");
  const qtyMinus = document.getElementById("qtyMinus");
  const qtyPlus = document.getElementById("qtyPlus");

  const syncQty = () => {
    if (qtyValue) qtyValue.textContent = String(qty);
  };

  if (qtyMinus) {
    qtyMinus.addEventListener("click", () => {
      qty = Math.max(1, qty - 1);
      syncQty();
    });
  }
  if (qtyPlus) {
    qtyPlus.addEventListener("click", () => {
      qty += 1;
      syncQty();
    });
  }

  const addToCartBtn = document.getElementById("addToCartBtn");
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
      const cart = Storage.getCart();
      const match = cart.find(
        (item) => String(item.id) === String(product.id) && String(item.size || "") === String(selectedSize || "")
      );
      if (match) {
        match.qty = (match.qty || 1) + qty;
      } else {
        cart.push({ id: product.id, qty, size: selectedSize || undefined });
      }
      Storage.setCart(cart);
      updateBadges();
    });
  }

  const favButton = document.getElementById("toggleFavBtn");
  const isFav = Storage.getFavs().some((favId) => String(favId) === String(product.id));
  updateFavoriteButton(favButton, isFav);
  if (favButton) {
    favButton.addEventListener("click", () => {
      const favs = Storage.getFavs();
      const idx = favs.findIndex((favId) => String(favId) === String(product.id));
      let nextFav = false;
      if (idx >= 0) {
        favs.splice(idx, 1);
      } else {
        favs.push(product.id);
        nextFav = true;
      }
      Storage.setFavs(favs);
      updateBadges();
      updateFavoriteButton(favButton, nextFav);
    });
  }

  const relatedGrid = document.getElementById("relatedGrid");
  if (relatedGrid) {
    const related = CatalogData.products
      .filter((item) => item.category === product.category && item.id !== product.id)
      .slice(0, 4);
    renderProductGrid(relatedGrid, related);
    attachProductCardHandlers(relatedGrid);
  }
}

document.addEventListener("DOMContentLoaded", initProductPage);
