const WHATSAPP_NUMBER = "77713226575";

function getCheckoutItems() {
  const cart = Storage.getCart();
  return cart
    .map((item) => {
      const product = CatalogData.getById(item.id);
      if (!product) return null;
      const qty = item.qty || 1;
      const imagePath = CatalogData.resolveImage(product.images && product.images[0]);
      const imageUrl = new URL(imagePath, window.location.href).href;
      return {
        ...item,
        qty,
        product,
        imageUrl,
        lineTotal: product.price * qty
      };
    })
    .filter((item) => item);
}

function renderCheckoutSummary(itemsEl, totalEl) {
  const items = getCheckoutItems();

  if (!items.length) {
    itemsEl.innerHTML = '<p class="text-sm text-muted-foreground">Корзина пуста</p>';
    totalEl.textContent = CatalogData.formatPrice(0);
    return { items: [], total: 0 };
  }

  itemsEl.innerHTML = items
    .map((item) => `
      <div class="flex justify-between text-sm">
        <span>${item.product.name} × ${item.qty}</span>
        <span>${CatalogData.formatPrice(item.lineTotal)}</span>
      </div>
    `)
    .join("");

  const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
  totalEl.textContent = CatalogData.formatPrice(total);
  return { items, total };
}

function buildWhatsAppMessage(details, items, total) {
  const lines = [
    "Новый заказ",
    `Имя: ${details.name || "-"}`,
    `Телефон: ${details.phone || "-"}`,
    `Адрес: ${details.address || "-"}`,
    "",
    "Товары:"
  ];

  items.forEach((item, index) => {
    lines.push(
      `${index + 1}. ${item.product.name} x${item.qty} — ${CatalogData.formatPrice(item.product.price)} = ${CatalogData.formatPrice(item.lineTotal)}`,
      `Фото: ${item.imageUrl}`
    );
  });

  lines.push("", `Итого: ${CatalogData.formatPrice(total)}`);

  return lines.join("\n");
}

function initCheckout() {
  const form = document.getElementById("checkoutForm");
  const itemsEl = document.getElementById("checkoutItems");
  const totalEl = document.getElementById("checkoutTotal");
  const successEl = document.getElementById("checkoutSuccess");
  const nameInput = document.getElementById("checkoutName");
  const phoneInput = document.getElementById("checkoutPhone");
  const cityInput = document.getElementById("checkoutCity");
  const addressInput = document.getElementById("checkoutAddress");

  if (!form || !itemsEl || !totalEl || !successEl) return;

  const summary = renderCheckoutSummary(itemsEl, totalEl);
  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.disabled = summary.items.length === 0;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const { items, total } = renderCheckoutSummary(itemsEl, totalEl);
    if (!items.length) return;

    const addressParts = [
      cityInput ? cityInput.value.trim() : "",
      addressInput ? addressInput.value.trim() : ""
    ].filter(Boolean);

    const message = buildWhatsAppMessage(
      {
        name: nameInput ? nameInput.value.trim() : "",
        phone: phoneInput ? phoneInput.value.trim() : "",
        address: addressParts.join(", ")
      },
      items,
      total
    );

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
    window.open(url, "_blank");

    successEl.classList.remove("hidden");
    form.classList.add("hidden");
    Storage.setCart([]);
    updateBadges();
  });
}

document.addEventListener("DOMContentLoaded", initCheckout);
