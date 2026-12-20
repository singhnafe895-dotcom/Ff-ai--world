(function () {
  const KEY = "ffaw_daily";

  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  function get() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {
        lastClaim: ""
      };
    } catch {
      return { lastClaim: "" };
    }
  }

  window.FFAWDaily = {
    canClaim() {
      return get().lastClaim !== today();
    },
    claim() {
      const data = get();

      if (data.lastClaim === today()) {
        return { success: false, message: "Already claimed today." };
      }

      data.lastClaim = today();
      localStorage.setItem(KEY, JSON.stringify(data));

      if (window.FFAWRewards) {
        window.FFAWRewards.addCrystals(5);
      }

      return { success: true, crystals: 5 };
    }
  };
})();