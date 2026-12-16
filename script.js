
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

  $("status-time").textContent = time;
  $("lock-clock").textContent = time;
  $("widget-clock").textContent = time;
  $("lock-date").textContent = date;
  $("widget-date").textContent = date;
}

updateClock();
setInterval(updateClock, 1000);

function unlock() {
  $("lock").classList.add("hidden");
  $("home").classList.remove("hidden");
}

function lock() {
  closeApp();
  $("app-screen").classList.add("hidden");
  $("home").classList.add("hidden");
  $("lock").classList.remove("hidden");
}

$("unlock").onclick = unlock;
$("lock-again").onclick = lock;

function goHome() {
  closeApp();
  $("app-screen").classList.add("hidden");
  $("home").classList.remove("hidden");
}

$("app-back").onclick = goHome;
$("app-home").onclick = goHome;

document.querySelectorAll("[data-app]").forEach(button => {
  button.onclick = () => {
    $("home").classList.add("hidden");
    $("app-screen").classList.remove("hidden");

    openApp(button.dataset.app, {
      title: $("app-title"),
      content: $("app-content")
    });
  };
});

$("control-open").onclick = () => {
  $("control-center").classList.toggle("hidden");
};

