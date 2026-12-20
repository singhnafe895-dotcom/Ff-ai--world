document.addEventListener("DOMContentLoaded", function () {
  try {
    window.FFApp.init();
    window.FFTheme.init();
    window.FFLoading.hide();
    console.log("FF AI World started successfully!");
  } catch (error) {
    console.error("Startup error:", error);
    window.FFLoading.hide();
    window.FFApp.showMessage("Startup problem. Please reload.");
  }
});