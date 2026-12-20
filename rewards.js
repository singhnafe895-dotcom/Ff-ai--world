(function () {
  const KEY = "ffaw_rewards";

  function get() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {
        crystals: 0
      };
    } catch {
      return { crystals: 0 };
    }
  }

  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  window.FFAWRewards = {
    get,
    addCrystals(amount) {
      const data = get();
      data.crystals += Math.max(0, Number(amount) || 0);
      save(data);
      return data.crystals;
    },
    spendCrystals(amount) {
      const data = get();
      amount = Math.max(0, Number(amount) || 0);

      if (data.crystals < amount) return false;

      data.crystals -= amount;
      save(data);
      return true;
    }
  };
})();