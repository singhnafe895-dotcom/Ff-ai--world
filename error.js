window.addEventListener("error", function (event) {
  console.error("FF AI World Error:", event.message);
});

window.addEventListener("unhandledrejection", function (event) {
  console.error("FF AI World Promise Error:", event.reason);
});