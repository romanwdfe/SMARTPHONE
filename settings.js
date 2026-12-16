
const KEY = "n1xros-settings";

export function initSettings() {
  const root = document.getElementById("os");

  if (!root) return;

  const wallpapers = [
    "blue",
    "purple",
    "sunset",
    "dark"
  ];

  let saved = {};

  try {
    saved = JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    saved = {};
  }

  function applyWallpaper(name) {
    if (!wallpapers.includes(name)) {
      name = "blue";
    }

    wallpapers.forEach(w => {
      root.classList.remove("wallpaper-" + w);
    });

    root.classList.add("wallpaper-" + name);

    saved.wallpaper = name;

    try {
      localStorage.setItem(KEY, JSON.stringify(saved));
    } catch (error) {
      console.warn("Einstellungen konnten nicht gespeichert werden.", error);
    }
  }

  applyWallpaper(
    wallpapers.includes(saved.wallpaper)
      ? saved.wallpaper
      : "blue"
  );

  // Tastenkürzel: W wechselt das Wallpaper
  window.addEventListener("keydown", event => {
    if (
      event.key.toLowerCase() !== "w" ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(
        document.activeElement?.tagName
      )
    ) {
      return;
    }

    const current = wallpapers.findIndex(w =>
      root.classList.contains("wallpaper-" + w)
    );

    const next = wallpapers[(current + 1) % wallpapers.length];

    applyWallpaper(next);

    if (typeof window.N1XToast === "function") {
      window.N1XToast("Wallpaper geändert!");
    }
  });

  // Einstellungen für andere Apps verfügbar machen
  window.N1XSettings = {
    applyWallpaper,
    getWallpaper() {
      return saved.wallpaper || "blue";
    },
    getWallpapers() {
      return [...wallpapers];
    }
  };
}
