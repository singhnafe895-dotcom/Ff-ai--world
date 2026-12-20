(function () {
  const KEY = "ffaw_statistics";

  function get() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {
        gamesPlayed: 0,
        crystalsCollected: 0,
        missionsCompleted: 0
      };
    } catch {
      return {
        gamesPlayed: 0,
        crystalsCollected: 0,
        missionsCompleted: 0
      };
    }
  }

  function update(field, amount) {
    const data = get();
    data[field] += Math.max(0, Number(amount) || 0);
    localStorage.setItem(KEY, JSON.stringify(data));
    return data;
  }

  window.FFAWStatistics = {
    get,
    gamePlayed() {
      return update("gamesPlayed", 1);
    },
    crystalsCollected(amount = 1) {
      return update("crystalsCollected", amount);
    },
    missionCompleted() {
      return update("missionsCompleted", 1);
    }
  };
})();