import{ createLobby} from "./game3d.js";
window.FFApp = {
  data: {
    level: 1,
    crystals: 0,
    missions: 0,
    playerName: "Player One"
  },

  init: function () {
    this.loadData();
    this.updateStats();
    this.bindEvents();
    lobby=createLobby(container);
    
import { createLobby } from "./game3d.js";

// START GAME
const container = document.getElementById("game-container");
const loading = document.getElementById("loading");
const message = document.getElementById("game-message");

let lobby;

try {

  lobby = createLobby(container);

  loading.classList.add("hidden");

  message.textContent = "LOBBY READY";

} catch (error) {

  loading.textContent = "GAME ERROR: " + error.message;
  console.error(error);

}

// GAME MODE SELECTION
const modeButtons = document.querySelectorAll(".mode");
const modeName = document.getElementById("mode-name");

modeButtons.forEach(button => {

  button.addEventListener("click", () => {

    modeButtons.forEach(item =>
      item.classList.remove("active")
    );

    button.classList.add("active");

    modeName.textContent = button.dataset.mode;

    message.textContent =
      button.dataset.mode + " MODE SELECTED";

  });

});

// CHARACTER COLOR
const colorPicker =
  document.getElementById("character-color");

colorPicker.addEventListener("input", event => {

  if (lobby) {
    lobby.changeColor(event.target.value);
  }

});

// MOVEMENT CONTROLS
const controls = {
  forward: document.getElementById("forward"),
  backward: document.getElementById("backward"),
  left: document.getElementById("left"),
  right: document.getElementById("right")
};

Object.entries(controls).forEach(([name, button]) => {

  button.addEventListener("pointerdown", event => {

    event.preventDefault();

    if (lobby) lobby.setMove(name, true);

    button.setPointerCapture(event.pointerId);

  });

  function stopMove() {
    if (lobby) lobby.setMove(name, false);
  }

  button.addEventListener("pointerup", stopMove);
  button.addEventListener("pointercancel", stopMove);
  button.addEventListener("lostpointercapture", stopMove);

});

// CAMERA ROTATION
document.getElementById("rotate")
  .addEventListener("click", () => {

    if (lobby) lobby.rotateCamera();

    message.textContent = "CAMERA ROTATED";

  });

// PLAY BUTTON
document.getElementById("play-button")
  .addEventListener("click", () => {

    const selectedMode = modeName.textContent;

    message.textContent =
      selectedMode + " MATCH PREPARING...";

    // Lobby prototype: actual match is not connected yet.
    document.getElementById("play-button")
      .textContent = "LOBBY MODE";

    setTimeout(() => {

      message.textContent =
        "3D LOBBY PROTOTYPE READY";

      document.getElementById("play-button")
        .textContent = "PLAY NOW";

    }, 1800);

  });

    this.updateCharacter();
    this.updateLanguage();
  },

  loadData: function () {
    try {
      const saved = localStorage.getItem("ffaw_player");

      if (saved) {
        const data = JSON.parse(saved);

        this.data.level = Number(data.level) || 1;
        this.data.crystals = Number(data.crystals) || 0;
        this.data.missions = Number(data.missions) || 0;

        if (typeof data.playerName === "string") {
          this.data.playerName = data.playerName.slice(0, 18);
        }
      }
    } catch (error) {
      console.warn("Could not load player data", error);
    }
  },

  saveData: function () {
    try {
      localStorage.setItem(
        "ffaw_player",
        JSON.stringify(this.data)
      );
    } catch (error) {
      console.warn("Could not save player data", error);
      this.showMessage("Could not save data on this device.");
    }
  },

  updateStats: function () {
    document.getElementById("levelValue").textContent = this.data.level;
    document.getElementById("crystalValue").textContent = this.data.crystals;
    document.getElementById("missionValue").textContent = this.data.missions;
  },

  bindEvents: function () {
    document.getElementById("playBtn").addEventListener("click", () => {
      this.openPanel("gamePanel");
    });

    document.getElementById("gameBtn").addEventListener("click", () => {
      this.openPanel("gamePanel");
    });

    document.getElementById("characterBtn").addEventListener("click", () => {
      this.openPanel("characterPanel");
    });

    document.getElementById("missionsBtn").addEventListener("click", () => {
      this.openPanel("missionsPanel");
    });

    document.getElementById("aiBtn").addEventListener("click", () => {
      this.openPanel("aiPanel");
    });

    document.getElementById("saveCharacterBtn").addEventListener("click", () => {
      this.saveCharacter();
    });

    document.getElementById("completeMissionBtn").addEventListener("click", () => {
      this.completeMission();
    });

    document.getElementById("chatForm").addEventListener("submit", (event) => {
      event.preventDefault();
      this.sendMessage();
    });

    document.getElementById("themeBtn").addEventListener("click", () => {
      window.FFTheme.toggle();
    });

    document.getElementById("languageBtn").addEventListener("click", () => {
      window.FFLanguage.toggle();
    });

    document.getElementById("helpBtn").addEventListener("click", () => {
      window.FFHelp.show();
    });
     
     document.getElementById("stopGameBtn").addEventListener("click", () => {
  window.dispatchEvent(
    new Event("ffaw-stop-game")
  );

  this.showMessage("Game paused.");
});
    document.querySelectorAll(".close-panel").forEach((button) => {
      button.addEventListener("click", () => {
        this.closePanels();
      });
    });
  },

 openPanel: function (id) {
  this.closePanels();

  const panel = document.getElementById(id);

  if (panel) {
    panel.classList.remove("hidden");
    panel.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  if (id === "gamePanel") {
    setTimeout(() => {
      window.dispatchEvent(
        new Event("ffaw-start-game")
      );
    }, 100);
  }
},

closePanels: function () {
  document.querySelectorAll(".content-panel").forEach((panel) => {
    panel.classList.add("hidden");
  });

  window.dispatchEvent(
    new Event("ffaw-stop-game")
  );
},

 aracter: function () {
    const input = document.getElementById("nameInput");
    const name = input.value.trim();

    if (!name) {
      this.showMessage("Please enter a player name.");
      return;
    }

    this.data.playerName = name.slice(0, 18);
    this.saveData();
    this.updateCharacter();
    this.showMessage("Character name saved!");
  },

  updateCharacter: function () {
    document.getElementById("characterName").textContent =
      this.data.playerName;

    document.getElementById("nameInput").value =
      this.data.playerName;
  },

  completeMission: function () {
    if (this.data.missions >= 1) {
      this.showMessage("This demo mission is already completed.");
      return;
    }

    this.data.missions += 1;
    this.data.crystals += FFConfig.missionReward;

    this.saveData();
    this.updateStats();

    document.getElementById("missionStatus").textContent =
      "Mission completed! 10 crystals added.";

    document.getElementById("completeMissionBtn").disabled = true;
    this.showMessage("Mission completed! +10 crystals");
  },

  sendMessage: function () {
    const input = document.getElementById("chatInput");
    const message = input.value.trim();

    if (!message) return;

    this.addChatMessage(message, "user-message");
    input.value = "";

    const reply = window.FFLanguage.reply(message);

    this.addChatMessage(reply, "bot-message");
  },

  addChatMessage: function (message, className) {
    const chat = document.getElementById("chatMessages");
    const item = document.createElement("p");

    item.className = className;
    item.textContent = message;

    chat.appendChild(item);
    chat.scrollTop = chat.scrollHeight;
  },

  updateLanguage: function () {
    document.getElementById("languageValue").textContent =
      window.FFLanguage.current === "hi" ? "Hindi" : "English";
  },

  showMessage: function (message) {
    const box = document.getElementById("messageBox");

    box.textContent = message;
    box.style.display = "block";

    clearTimeout(this.messageTimer);

    this.messageTimer = setTimeout(() => {
      box.style.display = "none";
    }, 2500);
  }
};