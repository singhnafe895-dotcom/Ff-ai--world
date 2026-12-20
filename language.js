window.FFLanguage = {
  current: localStorage.getItem("ffaw_language") || "en",

  toggle: function () {
    this.current = this.current === "en" ? "hi" : "en";

    localStorage.setItem("ffaw_language", this.current);

    window.FFApp.updateLanguage();

    window.FFApp.showMessage(
      this.current === "hi"
        ? "Hindi assistant selected."
        : "English assistant selected."
    );
  },

  reply: function (message) {
    const text = message.toLowerCase();

    if (this.current === "hi") {
      if (text.includes("hello") || text.includes("hi")) {
        return "नमस्ते! FF AI World में आपका स्वागत है।";
      }

      if (text.includes("game")) {
        return "गेम का 3D वर्जन अगले डेवलपमेंट पैकेट में बनेगा।";
      }

      if (text.includes("help")) {
        return "मदद के लिए Help बटन दबाएँ।";
      }

      return "मैं FF AI World का शुरुआती डेमो असिस्टेंट हूँ।";
    }

    if (text.includes("hello") || text.includes("hi")) {
      return "Hello! Welcome to FF AI World.";
    }

    if (text.includes("game")) {
      return "The 3D game world will be built in the next package.";
    }

    if (text.includes("help")) {
      return "Press the Help button to see project information.";
    }

    return "I am the starter demo assistant of FF AI World.";
  }
};