
import { initStorage } from "./storage.js";
import { initSettings } from "./settings.js";
import { initWidgets } from "./widgets.js";
import { initNotifications } from "./notifications.js";
import { initControlCenter } from "./control-center.js";
import { openApp, closeApp } from "./apps.js";

const $ = id => document.getElementById(id);

initStorage();
initSettings();
initWidgets();
initNotifications();
initControlCenter({ openApp });

let currentApp = null;

function updateClock() {
  const now = new Date();

  const time = now.toLocaleTimeString("de-DE", {
    hour: "2-digit",
    minute: "2-digit"
  });

  const date = now.toLocaleDateString("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  const elements = [
    "status-time",
    "lock-clock",
    "widget-clock"
  ];

  elements.forEach(id => {
    const element = $(id);
    if (element) element.textContent = time;
  });

  ["lock-date", "widget-date"].forEach(id => {
    const element = $(id);
    if (element) element.textContent = date;
  });
}

updateClock();
setInterval(updateClock, 1000);

// SPERRBILDSCHIRM

function unlock() {
  $("lock").classList.add("hidden");
  $("home").classList.remove("hidden");
}

function lock() {
  closeApp();
  currentApp = null;

  $("app-screen").classList.add("hidden");
  $("home").classList.add("hidden");
  $("control-center").classList.add("hidden");
  $("lock").classList.remove("hidden");
}

$("unlock").onclick = unlock;
$("lock-again").onclick = lock;

// HOME

function goHome() {
  closeApp();
  currentApp = null;

  $("app-screen").classList.add("hidden");
  $("home").classList.remove("hidden");
}

$("app-back").onclick = goHome;
$("app-home").onclick = goHome;

// APPS ÖFFNEN

function launchApp(key) {
  currentApp = key;

  $("home").classList.add("hidden");
  $("control-center").classList.add("hidden");
  $("app-screen").classList.remove("hidden");

  openApp(key, {
    title: $("app-title"),
    content: $("app-content")
  });
}

document.querySelectorAll("[data-app]").forEach(button => {
  button.addEventListener("click", () => {
    launchApp(button.dataset.app);
  });
});

// APP-SUCHE

const search = $("app-search");
const appGrid = $("app-grid");

if (search && appGrid) {
  search.addEventListener("input", () => {
    const query = search.value.toLowerCase().trim();

    appGrid.querySelectorAll("[data-app]").forEach(button => {
      const name = button.textContent.toLowerCase();
      const key = button.dataset.app.toLowerCase();

      button.style.display =
        name.includes(query) || key.includes(query)
          ? ""
          : "none";
    });
  });
}

// KONTROLLZENTRUM

const control = $("control-center");

$("control-open").onclick = () => {
  control.classList.toggle("hidden");
};

$("control-close").onclick = () => {
  control.classList.add("hidden");
};

$("control-settings").onclick = () => {
  control.classList.add("hidden");
  launchApp("settings");
};

// HELLIGKEIT

const brightness = $("brightness");

if (brightness) {
  brightness.addEventListener("input", () => {
    const value = Number(brightness.value);

    $("os").style.filter =
      `brightness(${value / 100})`;
  });
}

// LAUTSTÄRKE-ANZEIGE

const volume = $("volume");

if (volume) {
  volume.addEventListener("input", () => {
    localStorage.setItem("n1x-volume", volume.value);
  });

  volume.value = localStorage.getItem("n1x-volume") || 65;
}

// KONTROLLZENTRUM-SCHALTER

document.querySelectorAll("[data-toggle]").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");

    const enabled = button.classList.contains("active");

    button.style.background = enabled
      ? "#3478f6"
      : "";

    const name = button.dataset.toggle;

    if (typeof showToast === "function") {
      showToast(name + (enabled ? " aktiviert" : " deaktiviert"));
    }
  });
});

// ESC-TASTE

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (!$("control-center").classList.contains("hidden")) {
      $("control-center").classList.add("hidden");
    } else if (!$("app-screen").classList.contains("hidden")) {
      goHome();
    }
  }
});

// N1XRoS START

console.log("N1XRoS Version 2.0 gestartet!");
console.log("30 Apps geladen.");

