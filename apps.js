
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

const icons = {
  phone: "📞",
  messages: "💬",
  photos: "🖼️",
  camera: "📷",
  settings: "⚙️",
  calendar: "📅",
  notes: "📝",
  calculator: "🔢",
  safari: "🌐",
  music: "🎵",
  clock: "⏰",
  files: "📁"
};

function createCard(title, content) {
  const card = document.createElement("div");
  card.className = "app-card";

  const heading = document.createElement("h2");
  heading.textContent = title;

  card.appendChild(heading);

  if (typeof content === "string") {
    const paragraph = document.createElement("p");
    paragraph.textContent = content;
    card.appendChild(paragraph);
  } else if (content) {
    card.appendChild(content);
  }

  return card;
}

function createButton(text, callback) {
  const button = document.createElement("button");
  button.className = "app-button";
  button.textContent = text;
  button.addEventListener("click", callback);
  return button;
}

function createInput(placeholder) {
  const input = document.createElement("input");
  input.className = "app-input";
  input.placeholder = placeholder;
  return input;
}

function createNotes() {
  const area = document.createElement("textarea");
  area.className = "app-textarea";
  area.placeholder = "Schreibe deine Notizen hier ...";
  area.value = localStorage.getItem("n1x-notes") || "";

  area.addEventListener("input", () => {
    localStorage.setItem("n1x-notes", area.value);
  });

  return area;
}

function createCalculator() {
  const wrapper = document.createElement("div");

  const display = document.createElement("div");
  display.className = "calc-display";
  display.textContent = "0";

  const grid = document.createElement("div");
  grid.className = "calc-grid";

  const keys = [
    "7", "8", "9", "÷",
    "4", "5", "6", "×",
    "1", "2", "3", "−",
    "C", "0", "=", "+"
  ];

  let expression = "";

  keys.forEach(key => {
    const button = document.createElement("button");
    button.textContent = key;

    if (["÷", "×", "−", "+", "="].includes(key)) {
      button.className = "operator";
    }

    button.addEventListener("click", () => {
      if (key === "C") {
        expression = "";
        display.textContent = "0";
        return;
      }

      if (key === "=") {
        try {
          const safe = expression
            .replaceAll("×", "*")
            .replaceAll("÷", "/")
            .replaceAll("−", "-");

          if (!/^[0-9+\-*/.() ]+$/.test(safe)) {
            throw new Error("Ungültig");
          }

          const result = Function('"use strict"; return (' + safe + ')')();

          if (!Number.isFinite(result)) {
            throw new Error("Ungültig");
          }

          expression = String(result);
          display.textContent = expression;
        } catch {
          expression = "";
          display.textContent = "Fehler";
        }

        return;
      }

      expression += key;
      display.textContent = expression;
    });

    grid.appendChild(button);
  });

  wrapper.append(display, grid);
  return wrapper;
}

function createCalendar() {
  const wrapper = document.createElement("div");

  const heading = document.createElement("h2");
  heading.textContent = new Date().toLocaleDateString("de-DE", {
    month: "long",
    year: "numeric"
  });

  const date = document.createElement("p");
  date.textContent = "Heute: " + new Date().toLocaleDateString("de-DE");

  const input = document.createElement("input");
  input.type = "date";
  input.className = "app-input";

  const eventInput = createInput("Termin eingeben ...");

  const save = createButton("Termin speichern", () => {
    if (!input.value || !eventInput.value.trim()) return;

    const events = JSON.parse(
      localStorage.getItem("n1x-events") || "[]"
    );

    events.push({
      date: input.value,
      title: eventInput.value.trim()
    });

    localStorage.setItem("n1x-events", JSON.stringify(events));
    eventInput.value = "";
    renderEvents();
  });

  const list = document.createElement("div");

  function renderEvents() {
    list.replaceChildren();

    const events = JSON.parse(
      localStorage.getItem("n1x-events") || "[]"
    );

    events.forEach((event, index) => {
      const item = document.createElement("p");
      item.textContent = event.date + " – " + event.title + " ";

      const remove = createButton("Löschen", () => {
        events.splice(index, 1);
        localStorage.setItem("n1x-events", JSON.stringify(events));
        renderEvents();
      });

      item.appendChild(remove);
      list.appendChild(item);
    });
  }

  renderEvents();
  wrapper.append(heading, date, input, eventInput, save, list);

  return wrapper;
}

function createMusic() {
  const wrapper = document.createElement("div");
  const description = document.createElement("p");
  description.textContent =
    "Wähle eine Audiodatei von deinem Gerät aus.";

  const input = document.createElement("input");
  input.type = "file";
  input.accept = "audio/*";
  input.className = "app-input";

  const audio = document.createElement("audio");
  audio.controls = true;
  audio.style.width = "100%";

  input.addEventListener("change", () => {
    const file = input.files[0];
    if (file) {
      audio.src = URL.createObjectURL(file);
    }
  });

  wrapper.append(description, input, audio);
  return wrapper;
}

function createPhotos() {
  const wrapper = document.createElement("div");

  const description = document.createElement("p");
  description.textContent = "Wähle eigene Bilder aus.";

  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.multiple = true;
  input.className = "app-input";

  const gallery = document.createElement("div");
  gallery.className = "photo-grid";

  input.addEventListener("change", () => {
    gallery.replaceChildren();

    [...input.files].forEach(file => {
      const image = document.createElement("img");
      image.src = URL.createObjectURL(file);
      image.alt = file.name;
      gallery.appendChild(image);
    });
  });

  wrapper.append(description, input, gallery);
  return wrapper;
}

function createClock() {
  const wrapper = document.createElement("div");

  const time = document.createElement("h1");
  const date = document.createElement("p");

  function update() {
    const now = new Date();
    time.textContent = now.toLocaleTimeString("de-DE");
    date.textContent = now.toLocaleDateString("de-DE", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  update();

  const timer = document.createElement("p");
  timer.textContent = "Deine Uhr auf N1XRoS";

  wrapper.append(time, date, timer);
  return wrapper;
}

function createFiles() {
  const wrapper = document.createElement("div");

  const info = document.createElement("p");
  info.textContent = "Wähle Dateien von deinem Gerät aus.";

  const input = document.createElement("input");
  input.type = "file";
  input.multiple = true;
  input.className = "app-input";

  const list = document.createElement("div");

  input.addEventListener("change", () => {
    list.replaceChildren();

    [...input.files].forEach(file => {
      const item = document.createElement("p");
      item.textContent = "📄 " + file.name;
      list.appendChild(item);
    });
  });

  wrapper.append(info, input, list);
  return wrapper;
}

function createMessages() {
  const wrapper = document.createElement("div");
  const history = document.createElement("div");
  const input = createInput("Nachricht schreiben ...");

  const send = createButton("Senden", () => {
    if (!input.value.trim()) return;

    const message = document.createElement("p");
    message.textContent = "Du: " + input.value;

    history.appendChild(message);
    input.value = "";
  });

  wrapper.append(
    history,
    input,
    send
  );

  return wrapper;
}

function createSafari() {
  const wrapper = document.createElement("div");
  const info = document.createElement("p");
  info.textContent = "Öffne eine Webseite in deinem Browser.";

  const input = createInput("https://example.com");

  const button = createButton("Webseite öffnen", () => {
    try {
      const url = new URL(input.value);
      if (url.protocol === "https:" || url.protocol === "http:") {
        window.open(url.href, "_blank", "noopener,noreferrer");
      }
    } catch {
      input.focus();
    }
  });

  wrapper.append(info, input, button);
  return wrapper;
}

function createPhone() {
  const wrapper = document.createElement("div");
  const info = document.createElement("p");
  info.textContent = "Telefonnummer eingeben:";

  const input = createInput("Telefonnummer");
  input.type = "tel";

  const button = createButton("Anrufen", () => {
    if (input.value.trim()) {
      window.location.href = "tel:" + input.value.trim();
    }
  });

  wrapper.append(info, input, button);
  return wrapper;
}

function createCamera() {
  const wrapper = document.createElement("div");
  const info = document.createElement("p");
  info.textContent = "Wähle ein Foto von deinem Gerät aus.";

  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.capture = "environment";
  input.className = "app-input";

  wrapper.append(info, input);
  return wrapper;
}

function createSettings() {
  const wrapper = document.createElement("div");

  const info = document.createElement("p");
  info.textContent = "N1XRoS – Persönliche Einstellungen";

  const wallpaper = document.createElement("select");
  wallpaper.className = "app-select";

  [
    ["blue", "Ocean Blue"],
    ["purple", "Purple Dream"],
    ["sunset", "Sunset"],
    ["dark", "Midnight"]
  ].forEach(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    wallpaper.appendChild(option);
  });

  wallpaper.value = localStorage.getItem("n1x-wallpaper") || "blue";

  wallpaper.addEventListener("change", () => {
    localStorage.setItem("n1x-wallpaper", wallpaper.value);
    document.getElementById("os").className =
      "wallpaper-" + wallpaper.value;
  });

  wrapper.append(info, wallpaper);
  return wrapper;
}

function createDefault(key) {
  return createCard(
    names[key] || key,
    "Diese App gehört zu N1XRoS. Weitere Funktionen folgen."
  );
}

export function openApp(key, targets) {
  const name = names[key] || key;

  targets.title.textContent =
    (icons[key] || "📱") + " " + name;

  targets.content.replaceChildren();

  const heading = document.createElement("h2");
  heading.textContent = "Willkommen bei " + name;

  targets.content.appendChild(heading);

  const builders = {
    notes: createNotes,
    calculator: createCalculator,
    calendar: createCalendar,
    music: createMusic,
    photos: createPhotos,
    clock: createClock,
    files: createFiles,
    messages: createMessages,
    safari: createSafari,
    phone: createPhone,
    camera: createCamera,
    settings: createSettings
  };

  const app = builders[key] ? builders[key]() : createDefault(key);

  targets.content.appendChild(createCard(name, app));

  const footer = document.createElement("p");
  footer.textContent = "N1XRoS • Version 2.0";
  footer.style.textAlign = "center";
  footer.style.opacity = "0.5";

  targets.content.appendChild(footer);
}

export function closeApp() {
  // App-Ansicht wird durch die Hauptnavigation geschlossen.
}
