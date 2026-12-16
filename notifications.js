
export function initNotifications() {
  window.addEventListener("online", () => {
    window.N1XToast("Internetverbindung verfügbar.");
  });

  window.addEventListener("offline", () => {
    window.N1XToast("Du bist offline.");
  });
}

