
const KEY = "n1xros-data";

export function initStorage() {
  // Daten sicher laden
  function loadData() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch (error) {
      console.warn("N1XRoS: Daten konnten nicht geladen werden.", error);
      return {};
    }
  }

  // Toast-Nachrichten
  window.N1XToast = message => {
    const toast = document.getElementById("toast");

    if (!toast) {
      console.log("N1XRoS:", message);
      return;
    }

    toast.textContent = message;
    toast.classList.remove("hidden");

    clearTimeout(window.n1xTimer);

    window.n1xTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 2200);
  };

  // Speicher-System
  window.N1XStorage = {
    get(name, fallback = null) {
      const data = loadData();
      return data[name] ?? fallback;
    },

    set(name, value) {
      try {
        const data = loadData();

        data[name] = value;

        localStorage.setItem(KEY, JSON.stringify(data));

        return true;
      } catch (error) {
        window.N1XToast("Speichern fehlgeschlagen.");
        console.error(error);
        return false;
      }
    },

    remove(name) {
      try {
        const data = loadData();

        delete data[name];

        localStorage.setItem(KEY, JSON.stringify(data));

        return true;
      } catch (error) {
        window.N1XToast("Löschen fehlgeschlagen.");
        return false;
      }
    },

    clear() {
      try {
        localStorage.removeItem(KEY);
        window.N1XToast("Speicher zurückgesetzt!");
        return true;
      } catch (error) {
        return false;
      }
    },

    getAll() {
      return loadData();
    }
  };

  console.log("N1XRoS Speicher aktiviert!");
}
