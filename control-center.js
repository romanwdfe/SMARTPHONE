
export function initControlCenter({ openApp }) {
  const panel = document.getElementById("control-center");

  document.getElementById("control-close").onclick = () => {
    panel.classList.add("hidden");
  };

  document.querySelectorAll("[data-toggle]").forEach(button => {
    button.onclick = () => {
      button.classList.toggle("selected");
    };
  });

  document.getElementById("brightness").oninput = event => {
    document.getElementById("os").style.filter =
      `brightness(${event.target.value / 100})`;
  };

  document.getElementById("control-settings").onclick = () => {
    panel.classList.add("hidden");
    document.getElementById("home").classList.add("hidden");
    document.getElementById("app-screen").classList.remove("hidden");

    openApp("settings", {
      title: document.getElementById("app-title"),
      content: document.getElementById("app-content")
    });
  };

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      panel.classList.add("hidden");
    }
  });
}

