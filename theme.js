window.FFTheme = {
  init: function () {
    const savedTheme = localStorage.getItem("ffaw_theme");

    if (savedTheme === "light") {
      document.body.classList.add("light-theme");
    }
  },

  toggle: function () {
    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    localStorage.setItem(
      "ffaw_theme",
      isLight ? "light" : "dark"
    );

    document.getElementById("themeBtn").textContent =
      isLight ? "🌙 Dark" : "☀ Theme";
  }
};