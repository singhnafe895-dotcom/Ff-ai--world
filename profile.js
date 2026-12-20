(function () {
  const KEY = "ffaw_profile";

  function get() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {
        name: "Player",
        level: 1,
        xp: 0,
        crystals: 0
      };
    } catch {
      return { name: "Player", level: 1, xp: 0, crystals: 0 };
    }
  }

  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  window.FFAWProfile = {
    get,
    setName(name) {
      const p = get();
      p.name = String(name).trim().slice(0, 20) || "Player";
      save(p);
      return p;
    },
    addXP(amount) {
      const p = get();
      p.xp += Math.max(0, Number(amount) || 0);
      while (p.xp >= p.level * 100) {
        p.xp -= p.level * 100;
        p.level++;
      }
      save(p);
      return p;
    }
  };
})();