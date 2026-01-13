function renderFavorites(grid, emptyEl, contentEl) {
  const favIds = Storage.getFavs();
  const products = favIds
    .map((id) => CatalogData.getById(id))
    .filter((product) => product);

  if (!products.length) {
    emptyEl.classList.remove("hidden");
    contentEl.classList.add("hidden");
    grid.innerHTML = "";
    return;
  }

  emptyEl.classList.add("hidden");
  contentEl.classList.remove("hidden");
  renderProductGrid(grid, products);
}

function initFavorites() {
  const grid = document.getElementById("favoritesGrid");
  const emptyEl = document.getElementById("favoritesEmpty");
  const contentEl = document.getElementById("favoritesContent");

  if (!grid || !emptyEl || !contentEl) return;

  attachProductCardHandlers(grid);
  renderFavorites(grid, emptyEl, contentEl);

  grid.addEventListener("product:fav-toggle", (event) => {
    if (!event.detail || event.detail.isFav) return;
    renderFavorites(grid, emptyEl, contentEl);
  });
}

document.addEventListener("DOMContentLoaded", initFavorites);
