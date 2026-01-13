function formatCount(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} товар`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} товара`;
  return `${count} товаров`;
}

function getCheckedValues(inputs) {
  return inputs.filter((input) => input.checked).map((input) => input.value);
}

function initCatalog() {
  const grid = document.getElementById("catalogGrid");
  const countEl = document.getElementById("catalogCount");
  const titleEl = document.getElementById("catalogTitle");
  const sortSelect = document.getElementById("sortSelect");
  const priceMinInput = document.getElementById("priceMin");
  const priceMaxInput = document.getElementById("priceMax");
  const metalInputs = Array.from(document.querySelectorAll('input[data-filter="metal"]'));
  const purityInputs = Array.from(document.querySelectorAll('input[data-filter="purity"]'));

  if (!grid) return;

  attachProductCardHandlers(grid);

  const params = new URLSearchParams(window.location.search);
  const category = params.get("category") || params.get("cat");
  const filterNew = params.get("filter") === "new";

  const categoryLabel = category && CatalogData.categories[category];
  if (titleEl) {
    if (filterNew && categoryLabel) {
      titleEl.textContent = `Новинки — ${categoryLabel}`;
    } else if (filterNew) {
      titleEl.textContent = "Новинки";
    } else if (categoryLabel) {
      titleEl.textContent = categoryLabel;
    } else {
      titleEl.textContent = "Каталог";
    }
  }
  if (filterNew && sortSelect) {
    sortSelect.value = "new";
  }

  const applyFilters = () => {
    let items = CatalogData.products.slice();

    if (category) {
      items = items.filter((product) => product.category === category);
    }
    if (filterNew) {
      items = items.filter((product) => product.isNew);
    }

    const minValue = Number(priceMinInput && priceMinInput.value);
    const maxValue = Number(priceMaxInput && priceMaxInput.value);
    if (!Number.isNaN(minValue)) {
      items = items.filter((product) => product.price >= minValue);
    }
    if (!Number.isNaN(maxValue) && maxValue > 0) {
      items = items.filter((product) => product.price <= maxValue);
    }

    const metals = getCheckedValues(metalInputs);
    const purities = getCheckedValues(purityInputs);

    if (metals.length) {
      items = items.filter((product) => metals.includes(product.metal));
    }
    if (purities.length) {
      items = items.filter((product) => purities.includes(String(product.purity)));
    }

    const sort = sortSelect ? sortSelect.value : "popular";
    if (sort === "price-asc") {
      items.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      items.sort((a, b) => b.price - a.price);
    } else if (sort === "new") {
      items.sort((a, b) => {
        const aNew = a.isNew ? 1 : 0;
        const bNew = b.isNew ? 1 : 0;
        if (aNew !== bNew) return bNew - aNew;
        return a.price - b.price;
      });
    }

    renderProductGrid(grid, items);
    if (countEl) {
      countEl.textContent = formatCount(items.length);
    }
  };

  const onFilterChange = () => applyFilters();

  if (sortSelect) {
    sortSelect.addEventListener("change", onFilterChange);
  }
  if (priceMinInput) {
    priceMinInput.addEventListener("input", onFilterChange);
  }
  if (priceMaxInput) {
    priceMaxInput.addEventListener("input", onFilterChange);
  }
  metalInputs.forEach((input) => input.addEventListener("change", onFilterChange));
  purityInputs.forEach((input) => input.addEventListener("change", onFilterChange));

  applyFilters();
}

document.addEventListener("DOMContentLoaded", initCatalog);
