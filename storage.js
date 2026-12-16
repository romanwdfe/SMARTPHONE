
const KEY = "n1xros-data";

export function initStorage() {
  window.N1XStorage = {
    get(name, fallback = null) {
      try {
        const data = JSON.parse(localStorage.getItem(KEY) || "{}");
        return data[name] ?? fallback;
      } catch {
        return fallback;
      }
    },

    set(name, value) {
      try {
        const data = JSON.parse(localStorage.getItem(KEY) || "{}");
        data[name] = value;
        localStorage.setItem(KEY, JSON.stringify(data));
        return true;
      } catch {
        window.N1XToast("Speichern fehlgeschlagen.");
        return false;
      }
    },

    remove(name) {
      const data = JSON.parse(localStorage.getItem(KEY) || "{}");
      delete data[name];
      localStorage.setItem(KEY, JSON.stringify(data));
    }
  };

  window.N1XToast = message => {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.remove("hidden");

    clearTimeout(window.n1xTimer);
    window.n1xTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 2200);
  };
}

