function cartItemHtml(item, index) {
  const image = CatalogData.resolveImage(item.product.images && item.product.images[0]);
  const sizeInfo = item.size ? `<p class="text-sm text-muted-foreground">Размер: ${item.size}</p>` : "";

  return `
    <div class="flex gap-4 p-4 bg-card rounded-2xl shadow-card" data-index="${index}">
      <div class="w-24 h-24 bg-gradient-champagne rounded-xl overflow-hidden flex-shrink-0">
        <img src="${image}" alt="${item.product.name}" class="w-full h-full object-cover" />
      </div>
      <div class="flex-1">
        <a href="product.html?slug=${item.product.slug}" class="font-medium hover:text-primary">${item.product.name}</a>
        ${sizeInfo}
        <p class="font-serif font-semibold mt-1">${CatalogData.formatPrice(item.product.price)}</p>
        <div class="flex items-center gap-3 mt-3">
          <div class="flex items-center gap-2 bg-secondary rounded-lg">
            <button class="p-2 text-sm" type="button" data-action="decrease">-</button>
            <span class="w-6 text-center text-sm">${item.qty}</span>
            <button class="p-2 text-sm" type="button" data-action="increase">+</button>
          </div>
          <button class="text-muted-foreground hover:text-destructive" type="button" data-action="remove" aria-label="Удалить">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 6L6 18"></path>
              <path d="M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderCart() {
  const emptyEl = document.getElementById("cartEmpty");
  const contentEl = document.getElementById("cartContent");
  const itemsEl = document.getElementById("cartItems");
  const subtotalEl = document.getElementById("cartSubtotal");
  const totalEl = document.getElementById("cartTotal");

  if (!emptyEl || !contentEl || !itemsEl) return;

  let cart = Storage.getCart();
  const mapped = cart
    .map((item) => ({
      ...item,
      qty: item.qty || 1,
      product: CatalogData.getById(item.id)
    }))
    .filter((item) => item.product);

  if (mapped.length !== cart.length) {
    cart = mapped.map(({ product, ...rest }) => rest);
    Storage.setCart(cart);
  }

  if (!mapped.length) {
    emptyEl.classList.remove("hidden");
    contentEl.classList.add("hidden");
    itemsEl.innerHTML = "";
    if (subtotalEl) subtotalEl.textContent = CatalogData.formatPrice(0);
    if (totalEl) totalEl.textContent = CatalogData.formatPrice(0);
    updateBadges();
    return;
  }

  emptyEl.classList.add("hidden");
  contentEl.classList.remove("hidden");

  itemsEl.innerHTML = mapped.map(cartItemHtml).join("");

  const subtotal = mapped.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  if (subtotalEl) subtotalEl.textContent = CatalogData.formatPrice(subtotal);
  if (totalEl) totalEl.textContent = CatalogData.formatPrice(subtotal);
  updateBadges();
}

function initCart() {
  const itemsEl = document.getElementById("cartItems");
  if (!itemsEl) return;

  itemsEl.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const button = target.closest("button[data-action]");
    if (!button) return;

    const row = button.closest("[data-index]");
    if (!row) return;

    const index = Number(row.getAttribute("data-index"));
    if (Number.isNaN(index)) return;

    const cart = Storage.getCart();
    const item = cart[index];
    if (!item) return;

    const action = button.getAttribute("data-action");
    if (action === "increase") {
      item.qty = (item.qty || 1) + 1;
    } else if (action === "decrease") {
      const nextQty = (item.qty || 1) - 1;
      if (nextQty <= 0) {
        cart.splice(index, 1);
      } else {
        item.qty = nextQty;
      }
    } else if (action === "remove") {
      cart.splice(index, 1);
    }

    Storage.setCart(cart);
    renderCart();
  });

  renderCart();
}

document.addEventListener("DOMContentLoaded", initCart);
