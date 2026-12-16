
export function initWidgets() {
  const widget = document.querySelector(".widgets");

  if (!widget) return;

  widget.setAttribute("aria-label", "N1XRoS Widgets");

  // Uhrzeit und Datum
  let clock = document.getElementById("n1x-widget-clock");

  if (!clock) {
    clock = document.createElement("div");
    clock.id = "n1x-widget-clock";
    clock.className = "widget";
    widget.appendChild(clock);
  }

  // Begrüßung
  let greeting = document.getElementById("n1x-widget-greeting");

  if (!greeting) {
    greeting = document.createElement("div");
    greeting.id = "n1x-widget-greeting";
    greeting.className = "widget";
    widget.appendChild(greeting);
  }

  // Kalender
  let calendar = document.getElementById("n1x-widget-calendar");

  if (!calendar) {
    calendar = document.createElement("div");
    calendar.id = "n1x-widget-calendar";
    calendar.className = "widget";
    widget.appendChild(calendar);
  }

  function updateWidgets() {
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

    clock.innerHTML = `
      <div class="widget-title">Uhr</div>
      <div style="font-size:32px;font-weight:700">${time}</div>
      <div>${date}</div>
    `;

    const hour = now.getHours();

    let message = "Guten Tag";

    if (hour < 11) message = "Guten Morgen";
    else if (hour >= 18) message = "Guten Abend";

    greeting.innerHTML = `
      <div class="widget-title">N1XRoS</div>
      <div style="font-size:20px;font-weight:700">
        ${message} 👋
      </div>
      <div>Willkommen zurück!</div>
    `;

    calendar.innerHTML = `
      <div class="widget-title">Kalender</div>
      <div style="font-size:24px;font-weight:700">
        ${now.getDate()}
      </div>
      <div>${now.toLocaleDateString("de-DE", {
        month: "long",
        year: "numeric"
      })}</div>
    `;
  }

  updateWidgets();

  if (window.n1xWidgetTimer) {
    clearInterval(window.n1xWidgetTimer);
  }

  window.n1xWidgetTimer = setInterval(updateWidgets, 1000);

  console.log("N1XRoS Widgets aktiviert!");
}
