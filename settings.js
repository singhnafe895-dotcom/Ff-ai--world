(function () {
  const KEY = "ffaw_game_settings";

  const defaults = {
    sound: true,
    music: true,
    quality: "medium",
    language: "en"
  };

  function get() {
    try {
      return {
        ...defaults,
        ...(JSON.parse(localStorage.getItem(KEY)) || {})
      };
    } catch {
      return { ...defaults };
    }
  }

  window.FFAWSettings = {
    get,
    update(changes) {
      const data = { ...get(), ...changes };

      if (!["low", "medium", "high"].includes(data.quality)) {
        data.quality = "medium";
      }

      localStorage.setItem(KEY, JSON.stringify(data));
      return data;
    },
    reset() {
      localStorage.setItem(KEY, JSON.stringify(defaults));
      return get();
    }
  };
})();