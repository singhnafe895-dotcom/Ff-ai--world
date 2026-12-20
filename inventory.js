(function () {
  const KEY = "ffaw_inventory";

  function get() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  }

  function save(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
  }

  window.FFAWInventory = {
    get,
    add(item, quantity = 1) {
      const items = get();
      const found = items.find(x => x.name === item);

      if (found) found.quantity += quantity;
      else items.push({ name: item, quantity });

      save(items);
      return items;
    },
    remove(item, quantity = 1) {
      let items = get();
      const found = items.find(x => x.name === item);

      if (!found) return items;

      found.quantity -= quantity;
      items = items.filter(x => x.quantity > 0);
      save(items);
      return items;
    }
  };
})();