
const KEY = "n1xros-settings";

export function initSettings() {
  const root = document.getElementById("os");
  const wallpapers = ["blue", "purple", "sunset"];

  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {}

  function applyWallpaper(name) {
    wallpapers.forEach(w =>
      root.classList.remove("wallpaper-" + w)
    );
    root.classList.add("wallpaper-" + name);
    localStorage.setItem(KEY, JSON.stringify({
      wallpaper: name
    }));
  }

  applyWallpaper(
    wallpapers.includes(saved.wallpaper)
      ? saved.wallpaper
      : "blue"
  );

  window.addEventListener("keydown", event => {
    if (event.key.toLowerCase() !== "w") return;

    const current = wallpapers.findIndex(w =>
      root.classList.contains("wallpaper-" + w)
    );

    const next = wallpapers[(current + 1) % wallpapers.length];
    applyWallpaper(next);
    window.N1XToast("Wallpaper geändert!");
  });
}

