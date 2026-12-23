const DAYS = [
  { date: "2026-12-30", label: "Mer 30 Dic", short: "30 Dic" },
  { date: "2026-12-31", label: "Gio 31 Dic", short: "31 Dic" },
  { date: "2027-01-01", label: "Ven 1 Gen",  short: "1 Gen" },
  { date: "2027-01-02", label: "Sab 2 Gen",  short: "2 Gen" },
  { date: "2027-01-03", label: "Dom 3 Gen",  short: "3 Gen" },
  { date: "2027-01-04", label: "Lun 4 Gen",  short: "4 Gen" }
];

const CAT_ICONS = { posto: "🏰", pranzo: "🍽️", cena: "🕯️", pub: "🍺", evento: "✨" };
const DEFAULT_BANNER = "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?auto=format&fit=crop&w=1000&q=80";

// Knowledge base locale per compilazione automatica (celiachia, dintorni e locali GF)
const EDINBURGH_KB = [
  {
    match: ["pho"],
    isGlutenFree: true,
    glutenNotes: "Valutazione auto: quasi tutto il menu Pho è accreditato Coeliac UK (verifica sempre contaminazione crociata al tavolo).",
    nearbyThings: "Calton Hill, Princes Street Gardens, Waverley Steps.",
    nearbyShops: "St James Quarter, caffè con alternative GF e pasticcerie/botteghe in New Town."
  },
  {
    match: ["bread meats bread"],
    isGlutenFree: true,
    glutenNotes: "Valutazione auto: noto per opzioni burger senza glutine (chiedi conferma su pane e salse).",
    nearbyThings: "Lothian Road, Usher Hall, West End.",
    nearbyShops: "Botteghe di tè e bakery con opzioni gluten-free lungo Lothian Road e Queensferry Street."
  },
  {
    match: ["castello", "castle"],
    isGlutenFree: false,
    glutenNotes: "Valutazione auto: attrazione storica; per mangiare in sicurezza meglio spostarsi verso locali GF dedicati.",
    nearbyThings: "Royal Mile, Victoria Street, Grassmarket, Camera Obscura.",
    nearbyShops: "Librerie antiche e negozi su Victoria Street; per dolci/snack GF cerca café con opzioni senza glutine."
  },
  {
    match: ["frankenstein"],
    isGlutenFree: false,
    glutenNotes: "Valutazione auto: pub storico; per la cucina verifica direttamente con lo staff eventuali opzioni GF.",
    nearbyThings: "Greyfriars Kirkyard, National Museum of Scotland, Candlemaker Row.",
    nearbyShops: "Mercatini e locali su George IV Bridge / Cowgate (verifica opzioni senza glutine al banco)."
  }
];

function autoEnrichEvent(title, category, location, existing = null) {
  const hay = `${title} ${location}`.toLowerCase();
  const hit = EDINBURGH_KB.find(entry => entry.match.some(k => hay.includes(k)));

  const isFood = ["pranzo", "cena", "pub"].includes(category);
  const autoIsGF = hit ? hit.isGlutenFree : (isFood ? false : false);
  const autoGFNotes = hit
    ? hit.glutenNotes
    : (isFood
        ? `Valutazione auto per "${title}": non confermato come certificato celiaci nei dati locali; chiedi cucina separata e menu GF.`
        : `Valutazione auto per "${title}": luogo non ristorativo; verifica i locali GF nei dintorni.`);

  const autoNearbyThings = hit
    ? hit.nearbyThings
    : `Passeggiata nei dintorni di ${location || "Old Town"}, punti panoramici e scorci storici di Edimburgo.`;

  const autoNearbyShops = hit
    ? hit.nearbyShops
    : `Nei pressi di ${location || "centro"}: esplora café, bakery e piccoli negozi controllando sempre le opzioni senza glutine (GF).`;

  const autoBanner = (existing && existing.bannerUrl)
    ? existing.bannerUrl
    : (hay.includes("castello") || hay.includes("castle")
        ? "https://images.unsplash.com/photo-1569959220744-ff553533f492?auto=format&fit=crop&w=1000&q=80"
        : DEFAULT_BANNER);

  return {
    bannerUrl: autoBanner,
    isGlutenFree: autoIsGF,
    glutenNotes: autoGFNotes,
    nearbyThings: autoNearbyThings,
    nearbyShops: autoNearbyShops
  };
}

const INITIAL_EVENTS = [
  {
    id: "ev-1",
    title: "Castello di Edimburgo",
    category: "posto",
    location: "Castlehill, Edinburgh EH1 2NG",
    ...autoEnrichEvent("Castello di Edimburgo", "posto", "Castlehill, Edinburgh EH1 2NG"),
    bookingUrl: "",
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
    ...autoEnrichEvent("Frankenstein Pub", "evento", "26 George IV Bridge, Edinburgh EH1 1EN"),
    bookingUrl: "",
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
    ...autoEnrichEvent("Pho Edinburgh", "pranzo", "St James Quarter, Edinburgh"),
    bookingUrl: "",
    photos: []
  }
];

let events = JSON.parse(localStorage.getItem("edinburgh_events_v3")) || INITIAL_EVENTS;
let currentEventId = null;
let selectedMobileDay = DAYS[0].date;
let pendingPhotos = [];

function saveEvents() {
  localStorage.setItem("edinburgh_events_v3", JSON.stringify(events));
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
    timeZone: "Europe/London", hour: "2-digit", minute: "2-digit"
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
  if (btn.dataset.view) btn.addEventListener("click", () => switchView(btn.dataset.view));
});

function timeToMinutes(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function renderCalendar() {
  const grid = document.getElementById("calendarGrid");
  grid.innerHTML = `<div class="cal-header">Ora</div>`;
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

    events
      .filter(ev => ev.category !== "posto" && ev.startDay === day.date)
      .forEach(ev => {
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

  document.getElementById("detailMeta").textContent = ev.category === "posto"
    ? ev.location
    : `${ev.startDay} ${ev.startTime} → ${ev.endDay} ${ev.endTime} | ${ev.location}`;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.location || ev.title)}`;
  const linksDiv = document.getElementById("detailLinks");
  linksDiv.innerHTML = `<a href="${mapsUrl}" target="_blank" class="btn-primary">Apri su Google Maps</a>`;
  if (ev.bookingUrl) linksDiv.innerHTML += `<a href="${ev.bookingUrl}" target="_blank" class="btn-secondary">Sito / Prenotazione</a>`;

  const gfBox = document.getElementById("glutenSection");
  if (["pranzo", "cena", "pub"].includes(ev.category) || ev.isGlutenFree || ev.glutenNotes) {
    gfBox.classList.remove("hidden");
    document.getElementById("detailGlutenText").textContent = ev.glutenNotes || (ev.isGlutenFree ? "Sicuro per celiaci." : "Non confermato.");
  } else {
    gfBox.classList.add("hidden");
  }

  document.getElementById("detailNearbyThings").textContent = ev.nearbyThings || "";
  document.getElementById("detailNearbyShops").textContent = ev.nearbyShops || "";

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

document.getElementById("closeDetail").addEventListener("click", () => document.getElementById("detailModal").classList.add("hidden"));
document.getElementById("closeLightbox").addEventListener("click", () => document.getElementById("lightbox").classList.add("hidden"));

// FOTO DAL DISPOSITIVO + DRIVE
const photoUploadInput = document.getElementById("photoUpload");
const pendingPreview = document.getElementById("pendingPhotosPreview");

function renderPendingPhotos() {
  pendingPreview.innerHTML = "";
  pendingPhotos.forEach((src, idx) => {
    const wrap = document.createElement("div");
    wrap.className = "thumb-wrap";
    wrap.innerHTML = `<img src="${src}" alt="Anteprima" /><button type="button" class="thumb-remove">&times;</button>`;
    wrap.querySelector(".thumb-remove").addEventListener("click", () => {
      pendingPhotos.splice(idx, 1);
      renderPendingPhotos();
    });
    pendingPreview.appendChild(wrap);
  });
}

document.getElementById("pickDevicePhotoBtn").addEventListener("click", () => photoUploadInput.click());

photoUploadInput.addEventListener("change", async () => {
  for (const file of photoUploadInput.files) {
    const dataUrl = await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
    pendingPhotos.push(dataUrl);
  }
  photoUploadInput.value = "";
  renderPendingPhotos();
});

function extractDriveImageUrl(input) {
  const trimmed = input.trim();
  const match = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/) || trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (match) return `https://drive.google.com/uc?export=view&id=${match[1]}`;
  if (/^[a-zA-Z0-9_-]{15,}$/.test(trimmed)) return `https://drive.google.com/uc?export=view&id=${trimmed}`;
  return trimmed;
}

document.getElementById("pickDrivePhotoBtn").addEventListener("click", () => {
  document.getElementById("drivePhotoInput").value = "";
  document.getElementById("drivePhotoModal").classList.remove("hidden");
});

document.getElementById("closeDrivePhotoModal").addEventListener("click", () => {
  document.getElementById("drivePhotoModal").classList.add("hidden");
});

document.getElementById("confirmDrivePhotoBtn").addEventListener("click", () => {
  const val = document.getElementById("drivePhotoInput").value;
  const url = extractDriveImageUrl(val);
  if (url) {
    pendingPhotos.push(url);
    renderPendingPhotos();
  }
  document.getElementById("drivePhotoModal").classList.add("hidden");
});

// FORM AGGIUNGI / MODIFICA
const categorySelect = document.getElementById("category");
const dateTimeFields = document.getElementById("dateTimeFields");
const startDayInput = document.getElementById("startDay");
const endDayInput = document.getElementById("endDay");

categorySelect.addEventListener("change", () => {
  dateTimeFields.style.display = categorySelect.value === "posto" ? "none" : "block";
});
startDayInput.addEventListener("change", () => { endDayInput.value = startDayInput.value; });

document.getElementById("openAddModal").addEventListener("click", () => {
  document.getElementById("eventForm").reset();
  document.getElementById("eventId").value = "";
  document.getElementById("formHeading").textContent = "Nuovo Evento";
  document.getElementById("category").value = "evento";
  dateTimeFields.style.display = "block";
  pendingPhotos = [];
  renderPendingPhotos();
  document.getElementById("formModal").classList.remove("hidden");
});

document.getElementById("closeForm").addEventListener("click", () => document.getElementById("formModal").classList.add("hidden"));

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
  dateTimeFields.style.display = ev.category === "posto" ? "none" : "block";
  pendingPhotos = [...(ev.photos || [])];
  renderPendingPhotos();
  document.getElementById("formModal").classList.remove("hidden");
});

document.getElementById("deleteEventBtn").addEventListener("click", () => {
  events = events.filter(e => e.id !== currentEventId);
  saveEvents();
  document.getElementById("detailModal").classList.add("hidden");
  renderAll();
});

document.getElementById("eventForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("eventId").value || `ev-${Date.now()}`;
  const existing = events.find(ev => ev.id === id);

  const title = document.getElementById("title").value.trim();
  const category = document.getElementById("category").value;
  const location = document.getElementById("location").value.trim();
  const customBanner = document.getElementById("bannerUrl").value.trim();

  const enriched = autoEnrichEvent(title, category, location, { bannerUrl: customBanner });

  const eventData = {
    id,
    title,
    category,
    location,
    startDay: document.getElementById("startDay").value,
    startTime: document.getElementById("startTime").value,
    endDay: document.getElementById("endDay").value,
    endTime: document.getElementById("endTime").value,
    bookingUrl: document.getElementById("bookingUrl").value.trim(),
    bannerUrl: customBanner || enriched.bannerUrl,
    isGlutenFree: enriched.isGlutenFree,
    glutenNotes: enriched.glutenNotes,
    nearbyThings: enriched.nearbyThings,
    nearbyShops: enriched.nearbyShops,
    photos: [...pendingPhotos]
  };

  if (existing) events = events.map(ev => (ev.id === id ? eventData : ev));
  else events.push(eventData);

  saveEvents();
  document.getElementById("formModal").classList.add("hidden");
  renderAll();
});

// === GOOGLE DRIVE (OAuth 2.0 + Drive API v3) ===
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
        console.error("Errore login Google:", resp);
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
  if (!tokenClient) return alert("Script Google non ancora caricato, riprova.");
  tokenClient.requestAccessToken({ prompt: "consent" });
});

document.getElementById("driveSyncBtn").addEventListener("click", saveToDrive);

async function findDriveFile() {
  const query = encodeURIComponent(`name='${DRIVE_FILE_NAME}' and trashed=false`);
  const res = await fetch(`https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name)`, {
    headers: { Authorization: `Bearer ${driveAccessToken}` }
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.files && data.files.length > 0 ? data.files[0].id : null;
}

async function loadFromDrive() {
  driveFileId = await findDriveFile();
  if (!driveFileId) { await saveToDrive(); return; }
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
  const metadata = { name: DRIVE_FILE_NAME, mimeType: "application/json" };
  const fileContent = new Blob([JSON.stringify(events, null, 2)], { type: "application/json" });

  const form = new FormData();
  form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
  form.append("file", fileContent);

  const url = driveFileId
    ? `https://www.googleapis.com/upload/drive/v3/files/${driveFileId}?uploadType=multipart`
    : "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart";
  const method = driveFileId ? "PATCH" : "POST";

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
    const errText = await res.text();
    console.error("Drive upload failed:", res.status, errText);
    alert(`Errore durante il salvataggio su Drive (HTTP ${res.status}). Controlla la console.`);
  }
}

function renderAll() {
  updateWidgets();
  renderHeroStats();
  renderMobileDayPicker();
  renderCalendar();
  renderLists();
}

renderAll();
setInterval(updateWidgets, 30000);