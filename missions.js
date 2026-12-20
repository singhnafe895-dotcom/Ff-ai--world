(function () {
  const KEY = "ffaw_missions";

  const defaultMissions = [
    { id: 1, title: "Explore the map", reward: 10 },
    { id: 2, title: "Collect 5 crystals", reward: 20 },
    { id: 3, title: "Visit the game lobby", reward: 15 }
  ];

  function get() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  }

  window.FFAWMissions = {
    list() {
      return defaultMissions.map(m => ({
        ...m,
        completed: get().includes(m.id)
      }));
    },
    complete(id) {
      const done = get();
      const mission = defaultMissions.find(m => m.id === id);

      if (!mission || done.includes(id)) return false;

      done.push(id);
      localStorage.setItem(KEY, JSON.stringify(done));

      if (window.FFAWRewards) {
        window.FFAWRewards.addCrystals(mission.reward);
      }

      return true;
    }
  };
})();