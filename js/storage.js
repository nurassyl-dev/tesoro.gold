const Storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      localStorage.setItem(key, JSON.stringify(value));
    },
  
    getCart() { return this.get("cart", []); },          // [{id, qty, size}]
    setCart(items) { this.set("cart", items); },
  
    getFavs() { return this.get("favs", []); },          // [id, id, id]
    setFavs(ids) { this.set("favs", ids); }
  };