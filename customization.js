(function () {
  const KEY = "ffaw_customization";

  function get() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {
        character: "Starter",
        color: "#168cff"
      };
    } catch {
      return { character: "Starter", color: "#168cff" };
    }
  }

  window.FFAWCustomization = {
    get,
    setCharacter(name) {
      const data = get();
      data.character = String(name).slice(0, 25);
      localStorage.setItem(KEY, JSON.stringify(data));
      return data;
    },
    setColor(color) {
      if (!/^#[0-9a-f]{6}$/i.test(color)) return false;

      const data = get();
      data.color = color;
      localStorage.setItem(KEY, JSON.stringify(data));
      return data;
    }
  };
})();