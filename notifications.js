
export function initNotifications() {
  const KEY = "n1xros-notifications";

  let notifications = [];

  try {
    notifications = JSON.parse(
      localStorage.getItem(KEY) || "[]"
    );

    if (!Array.isArray(notifications)) {
      notifications = [];
    }
  } catch {
    notifications = [];
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(notifications));
    } catch (error) {
      console.warn("Benachrichtigungen konnten nicht gespeichert werden.", error);
    }
  }

  function notify(title, message) {
    const notification = {
      id: Date.now() + Math.random(),
      title: String(title),
      message: String(message),
      time: new Date().toLocaleTimeString("de-DE", {
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    notifications.unshift(notification);

    // Maximal 50 Einträge speichern
    notifications = notifications.slice(0, 50);

    save();

    if (typeof window.N1XToast === "function") {
      window.N1XToast(title + ": " + message);
    }

    window.dispatchEvent(
      new CustomEvent("n1x-notification", {
        detail: notification
      })
    );

    return notification;
  }

  window.N1XNotifications = {
    send(title, message) {
      return notify(title, message);
    },

    getAll() {
      return [...notifications];
    },

    clear() {
      notifications = [];
      save();

      if (typeof window.N1XToast === "function") {
        window.N1XToast("Benachrichtigungen gelöscht.");
      }
    },

    remove(id) {
      notifications = notifications.filter(n => n.id !== id);
      save();
    }
  };

  window.addEventListener("online", () => {
    notify("Internet", "Verbindung verfügbar.");
  });

  window.addEventListener("offline", () => {
    notify("Internet", "Du bist jetzt offline.");
  });

  console.log("N1XRoS Benachrichtigungen aktiviert!");
}

