
const KEY = "n1xros-control";

export function initControlCenter({ openApp }) {
  const panel = document.getElementById("control-center");
  const root = document.getElementById("os");

  if (!panel || !root) return;

  const closeButton = document.getElementById("control-close");

  // Gespeicherte Einstellungen laden
  let saved = {};

  try {
    saved = JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    saved = {};
  }

  const states = {
    wifi: saved.wifi ?? true,
    bluetooth: saved.bluetooth ?? true,
    airplane: saved.airplane ?? false,
    focus: saved.focus ?? false
  };

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(states));
    } catch (error) {
      console.warn("Kontrollzentrum konnte nicht speichern.", error);
    }
  }

  function showToast(message) {
    if (typeof window.N1XToast === "function") {
      window.N1XToast(message);
    }
  }

  function updateButtons() {
    document.querySelectorAll("[data-toggle]").forEach(button => {
      const key = button.dataset.toggle;

      if (!(key in states)) return;

      button.classList.toggle("selected", states[key]);
      button.setAttribute("aria-pressed", String(states[key]));
    });
  }

  // Kontrollzentrum öffnen und schließen
  window.N1XControl = {
    open() {
      panel.classList.remove("hidden");
    },

    close() {
      panel.classList.add("hidden");
    },

    toggle() {
      panel.classList.toggle("hidden");
    }
  };

  closeButton?.addEventListener("click", () => {
    panel.classList.add("hidden");
  });

  // Schalter
  document.querySelectorAll("[data-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const key = button.dataset.toggle;

      if (!(key in states)) return;

      states[key] = !states[key];

      button.classList.toggle("selected", states[key]);

      button.setAttribute("aria-pressed", String(states[key]));

      save();

      const names = {
        wifi: "WLAN",
        bluetooth: "Bluetooth",
        airplane: "Flugmodus",
        focus: "Nicht stören"
      };

      showToast(
        names[key] + (states[key] ? " aktiviert." : " deaktiviert.")
      );
    });
  });

  // Helligkeit
  const brightness = document.getElementById("brightness");

  if (brightness) {
    brightness.addEventListener("input", event => {
      const value = Number(event.target.value);

      root.style.filter = `brightness(${value / 100})`;

      try {
        localStorage.setItem("n1xros-brightness", String(value));
      } catch {}
    });

    try {
      const value = Number(
        localStorage.getItem("n1xros-brightness") || 100
      );

      brightness.value = value;
      root.style.filter = `brightness(${value / 100})`;
    } catch {}
  }

  // Lautstärke
  const volume = document.getElementById("volume");

  if (volume) {
    try {
      volume.value = localStorage.getItem("n1xros-volume") || 70;
    } catch {
      volume.value = 70;
    }

    volume.addEventListener("input", event => {
      try {
        localStorage.setItem("n1xros-volume", event.target.value);
      } catch {}
    });
  }

  // Einstellungen öffnen
  const settingsButton = document.getElementById("control-settings");

  settingsButton?.addEventListener("click", () => {
    panel.classList.add("hidden");

    document.getElementById("home")?.classList.add("hidden");
    document.getElementById("app-screen")?.classList.remove("hidden");

    if (typeof openApp === "function") {
      openApp("settings", {
        title: document.getElementById("app-title"),
        content: document.getElementById("app-content")
      });
    }
  });

  // ESC schließt das Kontrollzentrum
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      panel.classList.add("hidden");
    }
  });

  updateButtons();

  console.log("N1XRoS Kontrollzentrum aktiviert!");
}

