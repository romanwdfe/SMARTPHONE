
const names = {
  phone: "Telefon",
  messages: "Nachrichten",
  photos: "Fotos",
  camera: "Kamera",
  settings: "Einstellungen",
  calendar: "Kalender",
  notes: "Notizen",
  calculator: "Rechner",
  safari: "Safari",
  music: "Musik",
  clock: "Uhr",
  files: "Dateien"
};

export function openApp(key, targets) {
  const name = names[key] || key;
  targets.title.textContent = name;
  targets.content.innerHTML = "";

  const card = document.createElement("div");
  card.className = "app-card";

  const heading = document.createElement("h2");
  heading.textContent = name;

  const paragraph = document.createElement("p");
  paragraph.textContent =
    "Willkommen bei " + name + " auf N1XRoS. " +
    "Diese Anwendung wird in Phase 2 vollständig ausgebaut.";

  card.append(heading, paragraph);
  targets.content.append(card);

  const info = document.createElement("div");
  info.className = "app-card";
  info.innerHTML = `
    <h3>N1XRoS</h3>
    <p>Version 1.0 – Phase 1</p>
  `;
  targets.content.append(info);
}

export function closeApp() {
  // Apps werden beim Verlassen geschlossen.
}

