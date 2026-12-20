window.FFLoading = {
  show: function () {
    const screen = document.getElementById("loading");

    if (screen) {
      screen.style.display = "grid";
    }
  },

  hide: function () {
    const screen = document.getElementById("loading");

    if (screen) {
      screen.style.display = "none";
    }
  }
};