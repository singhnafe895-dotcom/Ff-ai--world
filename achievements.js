(function () {
  const KEY = "ffaw_achievements";

  const achievements = [
    { id: "first_game", title: "First Game", target: 1 },
    { id: "crystal_collector", title: "Crystal Collector", target: 10 },
    { id: "mission_master", title: "Mission Starter", target: 3 }
  ];

  function get() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  }

  window.FFAWAchievements = {
    list() {
      const unlocked = get();
      return achievements.map(a => ({
        ...a,
        unlocked: unlocked.includes(a.id)
      }));
    },
    unlock(id) {
      const item = achievements.find(a => a.id === id);
      if (!item) return false;

      const unlocked = get();
      if (unlocked.includes(id)) return false;

      unlocked.push(id);
      localStorage.setItem(KEY, JSON.stringify(unlocked));
      return true;
    }
  };
})();