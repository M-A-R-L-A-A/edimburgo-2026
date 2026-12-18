
// === INTEGRAZIONE GOOGLE DRIVE (OAuth 2.0 + Drive API v3) ===
const GOOGLE_CLIENT_ID = "427051481666-73cemtu0akca7l9ujb8f0gusmlcok6mc.apps.googleusercontent.com";
const DRIVE_FILE_NAME = "edimburgo-2026.json";
const DRIVE_SCOPES = "https://www.googleapis.com/auth/drive.file";

let tokenClient;
let driveAccessToken = null;
let driveFileId = null;

function initGoogleDrive() {
  if (!window.google || !google.accounts) return;
  tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: GOOGLE_CLIENT_ID,
    scope: DRIVE_SCOPES,
    callback: async (resp) => {
      if (resp.error) {
        alert("Errore login Google: " + resp.error);
        return;
      }
      driveAccessToken = resp.access_token;
      document.getElementById("driveConnectBtn").textContent = "Drive connesso";
      document.getElementById("driveSyncBtn").classList.remove("hidden");
      await loadFromDrive();
    }
  });
}

document.getElementById("driveConnectBtn").addEventListener("click", () => {
  if (!tokenClient) initGoogleDrive();
  tokenClient.requestAccessToken({ prompt: "consent" });
});

document.getElementById("driveSyncBtn").addEventListener("click", async () => {
  await saveToDrive();
});

async function findDriveFile() {
  const query = encodeURIComponent(`name='${DRIVE_FILE_NAME}' and trashed=false`);
  const res = await fetch(`https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name)`, {
    headers: { Authorization: `Bearer ${driveAccessToken}` }
  });
  const data = await res.json();
  return data.files && data.files.length > 0 ? data.files[0].id : null;
}

async function loadFromDrive() {
  driveFileId = await findDriveFile();
  if (!driveFileId) {
    // Prima volta: crea il file su Drive con gli eventi attuali
    await saveToDrive();
    return;
  }
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${driveFileId}?alt=media`, {
    headers: { Authorization: `Bearer ${driveAccessToken}` }
  });
  if (res.ok) {
    const remoteEvents = await res.json();
    if (Array.isArray(remoteEvents)) {
      events = remoteEvents;
      saveEvents();
      renderAll();
    }
  }
}

async function saveToDrive() {
  if (!driveAccessToken) return;
  const metadata = {
    name: DRIVE_FILE_NAME,
    mimeType: "application/json"
  };
  const fileContent = new Blob([JSON.stringify(events, null, 2)], { type: "application/json" });

  const form = new FormData();
  form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
  form.append("file", fileContent);

  let url = "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart";
  let method = "POST";

  if (driveFileId) {
    url = `https://www.googleapis.com/upload/drive/v3/files/${driveFileId}?uploadType=multipart`;
    method = "PATCH";
  }

  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${driveAccessToken}` },
    body: form
  });

  if (res.ok) {
    const data = await res.json();
    driveFileId = data.id;
    alert("Itinerario salvato su Google Drive!");
  } else {
    alert("Errore durante il salvataggio su Drive.");
  }
}

// Ricordati anche di correggere il bug di data/ora quando apri "+ Aggiungi":
document.getElementById("openAddModal").addEventListener("click", () => {
  document.getElementById("eventForm").reset();
  document.getElementById("eventId").value = "";
  document.getElementById("formHeading").textContent = "Nuovo Evento";
  document.getElementById("category").value = "evento";
  dateTimeFields.style.display = "block";
  document.getElementById("formModal").classList.remove("hidden");
});



const DAYS = [
  { date: "2026-12-30", label: "Mer 30 Dic", short: "30 Dic" },
  { date: "2026-12-31", label: "Gio 31 Dic", short: "31 Dic" },
  { date: "2027-01-01", label: "Ven 1 Gen",  short: "1 Gen" },
  { date: "2027-01-02", label: "Sab 2 Gen",  short: "2 Gen" },
  { date: "2027-01-03", label: "Dom 3 Gen",  short: "3 Gen" },
  { date: "2027-01-04", label: "Lun 4 Gen",  short: "4 Gen" }
];

const CAT_ICONS = {
  posto: "🏰",
  pranzo: "🍽️",
  cena: "🕯️",
  pub: "🍺",
  evento: "✨"
};

const DEFAULT_BANNER = "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?auto=format&fit=crop&w=1000&q=80";

const INITIAL_EVENTS = [
  {
    id: "ev-1",
    title: "Castello di Edimburgo",
    category: "posto",
    location: "Castlehill, Edinburgh EH1 2NG",
    bannerUrl: "https://images.unsplash.com/photo-1569959220744-ff553533f492?auto=format&fit=crop&w=1000&q=80",
    bookingUrl: "",
    isGlutenFree: false,
    glutenNotes: "",
    nearbyThings: "Victoria Street, Grassmarket, Camera Obscura, Royal Mile.",
    nearbyShops: "Negozi di cashmere e librerie storiche. Per una pausa dolce con opzioni GF: controlla i café lungo Victoria Street.",
    photos: []
  },
  {
    id: "ev-2",
    title: "Frankenstein Pub",
    category: "evento",
    location: "26 George IV Bridge, Edinburgh EH1 1EN",
    startDay: "2026-12-31",
    startTime: "21:00",
    endDay: "2027-01-01",
    endTime: "01:00",
    bannerUrl: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80",
    bookingUrl: "",
    isGlutenFree: true,
    glutenNotes: "Verifica le opzioni drink/cibo direttamente al banco.",
    nearbyThings: "Greyfriars Kirkyard, National Museum of Scotland.",
    nearbyShops: "Botteghe vintage e pub storici su Cowgate e George IV Bridge.",
    photos: []
  },
  {
    id: "ev-3",
    title: "Pho Edinburgh",
    category: "pranzo",
    location: "St James Quarter, Edinburgh",
    startDay: "2026-12-30",
    startTime: "13:00",
    endDay: "2026-12-30",
    endTime: "14:30",
    bannerUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=1000&q=80",
    bookingUrl: "",
    isGlutenFree: true,
    glutenNotes: "Quasi tutto il menu è certificato senza glutine (Coeliac UK).",
    nearbyThings: "Calton Hill, Princes Street, Waverley.",
    nearbyShops: "Negozi al St James Quarter e café con alternative senza glutine.",
    photos: []
  }
];

let events = JSON.parse(localStorage.getItem("edinburgh_events_v2")) || INITIAL_EVENTS;
let currentEventId = null;
let selectedMobileDay = DAYS[0].date;

function saveEvents() {
  localStorage.setItem("edinburgh_events_v2", JSON.stringify(events));
}

function updateWidgets() {
  const tripStart = new Date("2026-12-30T00:00:00Z");
  const now = new Date();
  const diffDays = Math.ceil((tripStart - now) / (1000 * 60 * 60 * 24));
  const cdEl = document.getElementById("countdownWidget");
  if (diffDays > 0) cdEl.textContent = `-${diffDays} giorni`;
  else if (diffDays >= -5) cdEl.textContent = "In viaggio!";
  else cdEl.textContent = "Edimburgo 2026/27";

  const ukTime = new Intl.DateTimeFormat("it-IT", {
    timeZone: "Europe/London",
    hour: "2-digit",
    minute: "2-digit"
  }).format(now);
  document.getElementById("ukTimeWidget").textContent = `UK ${ukTime}`;
}

function renderHeroStats() {
  const posti = events.filter(e => e.category === "posto").length;
  const food = events.filter(e => ["pranzo", "cena", "pub"].includes(e.category)).length;
  const gf = events.filter(e => e.isGlutenFree).length;
  document.getElementById("heroStats").innerHTML = `
    <span class="stat-pill">🏰 ${posti} posti</span>
    <span class="stat-pill">🍽️ ${food} locali</span>
    <span class="stat-pill">✅ ${gf} GF</span>
  `;
}

function renderMobileDayPicker() {
  const picker = document.getElementById("mobileDayPicker");
  picker.innerHTML = "";
  DAYS.forEach(d => {
    const btn = document.createElement("button");
    btn.className = `mobile-day-btn ${d.date === selectedMobileDay ? "active" : ""}`;
    btn.textContent = d.short;
    btn.addEventListener("click", () => {
      selectedMobileDay = d.date;
      renderMobileDayPicker();
      renderCalendar();
    });
    picker.appendChild(btn);
  });
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("active");
  const btn = document.querySelector(`.tab-btn[data-view="${viewName}"]`);
  if (btn) btn.classList.add("active");
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

function timeToMinutes(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function renderCalendar() {
  const grid = document.getElementById("calendarGrid");
  grid.innerHTML = "";

  grid.innerHTML += `<div class="cal-header">Ora</div>`;
  DAYS.forEach(d => {
    const activeCls = d.date === selectedMobileDay ? "is-mobile-active" : "";
    grid.innerHTML += `<div class="cal-header day-header-desktop ${activeCls}">${d.label}</div>`;
  });

  const timeCol = document.createElement("div");
  timeCol.className = "time-col";
  for (let h = 0; h < 24; h++) {
    const cell = document.createElement("div");
    cell.className = "hour-cell";
    cell.textContent = `${String(h).padStart(2, "0")}:00`;
    timeCol.appendChild(cell);
  }
  grid.appendChild(timeCol);

  DAYS.forEach(day => {
    const col = document.createElement("div");
    const activeCls = day.date === selectedMobileDay ? "is-mobile-active" : "";
    col.className = `day-col day-col-desktop ${activeCls}`;
    for (let h = 0; h < 24; h++) {
      const slot = document.createElement("div");
      slot.className = "day-slot";
      col.appendChild(slot);
    }

    const dayEvents = events.filter(ev => ev.category !== "posto" && ev.startDay === day.date);
    dayEvents.forEach(ev => {
      const startMin = timeToMinutes(ev.startTime || "12:00");
      let endMin = timeToMinutes(ev.endTime || "13:00");
      if (ev.endDay && ev.endDay !== ev.startDay) endMin = 24 * 60;
      const duration = Math.max(30, endMin - startMin);

      const block = document.createElement("div");
      block.className = `event-block cat-${ev.category}`;
      block.style.top = `${(startMin / 60) * 44}px`;
      block.style.height = `${(duration / 60) * 44}px`;
      block.textContent = `${CAT_ICONS[ev.category] || ""} ${ev.title}`;
      block.addEventListener("click", () => openDetailModal(ev.id));
      col.appendChild(block);
    });

    grid.appendChild(col);
  });
}

function renderLists() {
  const placesList = document.getElementById("placesList");
  const foodList = document.getElementById("foodList");
  placesList.innerHTML = "";
  foodList.innerHTML = "";

  events.forEach(ev => {
    const bg = ev.bannerUrl || DEFAULT_BANNER;
    if (ev.category === "posto") {
      const card = document.createElement("div");
      card.className = "item-card";
      card.innerHTML = `
        <div class="card-thumb" style="background-image:url('${bg}')"></div>
        <div class="card-body">
          <span class="badge">${CAT_ICONS.posto} Posto da vedere</span>
          <h3>${ev.title}</h3>
          <p>${ev.location}</p>
        </div>
      `;
      card.addEventListener("click", () => openDetailModal(ev.id));
      placesList.appendChild(card);
    } else if (["pranzo", "cena", "pub"].includes(ev.category)) {
      const card = document.createElement("div");
      card.className = "item-card";
      card.innerHTML = `
        <div class="card-thumb" style="background-image:url('${bg}')"></div>
        <div class="card-body">
          <span class="badge">${CAT_ICONS[ev.category] || ""} ${ev.category}</span>
          ${ev.isGlutenFree ? '<span class="badge badge-gf">GF</span>' : ''}
          <h3>${ev.title}</h3>
          <p>${ev.startDay || ""} ${ev.startTime || ""} — ${ev.location}</p>
        </div>
      `;
      card.addEventListener("click", () => {
        if (ev.startDay) selectedMobileDay = ev.startDay;
        renderMobileDayPicker();
        renderCalendar();
        switchView("week");
        openDetailModal(ev.id);
      });
      foodList.appendChild(card);
    }
  });
}

function openDetailModal(id) {
  const ev = events.find(e => e.id === id);
  if (!ev) return;
  currentEventId = id;

  document.getElementById("detailBanner").style.backgroundImage = `url('${ev.bannerUrl || DEFAULT_BANNER}')`;
  document.getElementById("detailCategory").textContent = ev.category === "posto" ? "Posto da vedere" : ev.category;
  document.getElementById("detailTitle").textContent = ev.title;

  const meta = document.getElementById("detailMeta");
  meta.textContent = ev.category === "posto"
    ? ev.location
    : `${ev.startDay} ${ev.startTime} → ${ev.endDay} ${ev.endTime} | ${ev.location}`;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.location || ev.title)}`;
  const linksDiv = document.getElementById("detailLinks");
  linksDiv.innerHTML = `<a href="${mapsUrl}" target="_blank" class="btn-primary">Apri su Google Maps</a>`;
  if (ev.bookingUrl) {
    linksDiv.innerHTML += `<a href="${ev.bookingUrl}" target="_blank" class="btn-secondary">Sito / Prenotazione</a>`;
  }

  const gfBox = document.getElementById("glutenSection");
  if (["pranzo", "cena", "pub"].includes(ev.category) || ev.isGlutenFree || ev.glutenNotes) {
    gfBox.classList.remove("hidden");
    document.getElementById("detailGlutenText").textContent = ev.isGlutenFree
      ? `Sicuro per celiaci / opzioni senza glutine. ${ev.glutenNotes || ""}`
      : `Non segnalato come certificato GF. ${ev.glutenNotes || ""}`;
  } else {
    gfBox.classList.add("hidden");
  }

  document.getElementById("detailNearbyThings").textContent = ev.nearbyThings || "Nessuna nota inserita.";
  document.getElementById("detailNearbyShops").textContent = ev.nearbyShops || "Nessuna nota inserita.";

  const photosDiv = document.getElementById("detailPhotos");
  photosDiv.innerHTML = "";
  if (ev.photos && ev.photos.length > 0) {
    document.getElementById("photosSection").classList.remove("hidden");
    ev.photos.forEach(src => {
      const img = document.createElement("img");
      img.src = src;
      img.addEventListener("click", () => {
        document.getElementById("lightboxImg").src = src;
        document.getElementById("lightbox").classList.remove("hidden");
      });
      photosDiv.appendChild(img);
    });
  } else {
    document.getElementById("photosSection").classList.add("hidden");
  }

  document.getElementById("detailModal").classList.remove("hidden");
}

document.getElementById("closeDetail").addEventListener("click", () => {
  document.getElementById("detailModal").classList.add("hidden");
});

document.getElementById("closeLightbox").addEventListener("click", () => {
  document.getElementById("lightbox").classList.add("hidden");
});

// FORM AGGIUNGI / MODIFICA
const categorySelect = document.getElementById("category");
const dateTimeFields = document.getElementById("dateTimeFields");
const startDayInput = document.getElementById("startDay");
const endDayInput = document.getElementById("endDay");

categorySelect.addEventListener("change", () => {
  dateTimeFields.style.display = categorySelect.value === "posto" ? "none" : "block";
});

startDayInput.addEventListener("change", () => {
  endDayInput.value = startDayInput.value;
});

document.getElementById("openAddModal").addEventListener("click", () => {
  document.getElementById("eventForm").reset();
  document.getElementById("eventId").value = "";
  document.getElementById("formHeading").textContent = "Nuovo Evento";
  document.getElementById("category").value = "evento"; // così data e ora sono subito visibili
  dateTimeFields.style.display = "block";
  document.getElementById("formModal").classList.remove("hidden");
});

document.getElementById("closeForm").addEventListener("click", () => {
  document.getElementById("formModal").classList.add("hidden");
});

document.getElementById("editEventBtn").addEventListener("click", () => {
  const ev = events.find(e => e.id === currentEventId);
  if (!ev) return;
  document.getElementById("detailModal").classList.add("hidden");
  document.getElementById("formHeading").textContent = "Modifica Evento";
  document.getElementById("eventId").value = ev.id;
  document.getElementById("title").value = ev.title;
  document.getElementById("category").value = ev.category;
  document.getElementById("location").value = ev.location;
  document.getElementById("startDay").value = ev.startDay || "2026-12-30";
  document.getElementById("startTime").value = ev.startTime || "12:00";
  document.getElementById("endDay").value = ev.endDay || "2026-12-30";
  document.getElementById("endTime").value = ev.endTime || "13:30";
  document.getElementById("bookingUrl").value = ev.bookingUrl || "";
  document.getElementById("bannerUrl").value = ev.bannerUrl || "";
  document.getElementById("isGlutenFree").checked = !!ev.isGlutenFree;
  document.getElementById("glutenNotes").value = ev.glutenNotes || "";
  document.getElementById("nearbyThings").value = ev.nearbyThings || "";
  document.getElementById("nearbyShops").value = ev.nearbyShops || "";
  dateTimeFields.style.display = ev.category === "posto" ? "none" : "block";
  document.getElementById("formModal").classList.remove("hidden");
});

document.getElementById("deleteEventBtn").addEventListener("click", () => {
  events = events.filter(e => e.id !== currentEventId);
  saveEvents();
  document.getElementById("detailModal").classList.add("hidden");
  renderAll();
});

document.getElementById("eventForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("eventId").value || `ev-${Date.now()}`;
  const existing = events.find(ev => ev.id === id);

  const files = document.getElementById("photoUpload").files;
  const newPhotos = [];
  for (const file of files) {
    const dataUrl = await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
    newPhotos.push(dataUrl);
  }

  const eventData = {
    id,
    title: document.getElementById("title").value,
    category: document.getElementById("category").value,
    location: document.getElementById("location").value,
    startDay: document.getElementById("startDay").value,
    startTime: document.getElementById("startTime").value,
    endDay: document.getElementById("endDay").value,
    endTime: document.getElementById("endTime").value,
    bookingUrl: document.getElementById("bookingUrl").value,
    bannerUrl: document.getElementById("bannerUrl").value,
    isGlutenFree: document.getElementById("isGlutenFree").checked,
    glutenNotes: document.getElementById("glutenNotes").value,
    nearbyThings: document.getElementById("nearbyThings").value,
    nearbyShops: document.getElementById("nearbyShops").value,
    photos: [...(existing ? existing.photos : []), ...newPhotos]
  };

  if (existing) {
    events = events.map(ev => (ev.id === id ? eventData : ev));
  } else {
    events.push(eventData);
  }

  saveEvents();
  document.getElementById("formModal").classList.add("hidden");
  renderAll();
});

function renderAll() {
  updateWidgets();
  renderHeroStats();
  renderMobileDayPicker();
  renderCalendar();
  renderLists();
}

renderAll();
setInterval(updateWidgets, 30000);