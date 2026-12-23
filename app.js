const DAYS = [
  { date: "2026-12-30", label: "Mer 30 Dic", short: "30 Dic" },
  { date: "2026-12-31", label: "Gio 31 Dic", short: "31 Dic" },
  { date: "2027-01-01", label: "Ven 1 Gen",  short: "1 Gen" },
  { date: "2027-01-02", label: "Sab 2 Gen",  short: "2 Gen" },
  { date: "2027-01-03", label: "Dom 3 Gen",  short: "3 Gen" },
  { date: "2027-01-04", label: "Lun 4 Gen",  short: "4 Gen" }
];

const CAT_ICONS = { posto: "🏰", pranzo: "🍽️", cena: "🕯️", pub: "🍺", evento: "✨" };
const DEFAULT_BANNER = "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?auto=format&fit=crop&w=1200&q=80";

// === EVENTI CONDIVISI (incolla qui l'output di "Copia per GitHub" per sincronizzare tutti i dispositivi) ===
const SHARED_EVENTS = [];

const EDINBURGH_KB = [
  {
    match: ["pho"],
    bannerUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=1200&q=80",
    isGlutenFree: true,
    hasNearbyGf: true,
    glutenNotes: "100% Gluten-Free certificato da Coeliac UK — verifica sempre la contaminazione crociata al tavolo.",
    nearbyThings: "St James Quarter, Princes Street Gardens e partenza della passeggiata per Calton Hill.",
    nearbyShops: "Boutique del St James Quarter e caffè/pasticcerie con opzioni senza glutine al piano superiore."
  },
  {
    match: ["bread meats bread"],
    bannerUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    isGlutenFree: true,
    hasNearbyGf: true,
    glutenNotes: "Opzioni burger senza glutine disponibili — chiedi conferma su pane, salse e friggitrice.",
    nearbyThings: "North Bridge / Royal Mile oppure Lothian Road e West End.",
    nearbyShops: "Caffè e bakery con alternative senza glutine lungo North Bridge, Cockburn Street e Lothian Road."
  },
  {
    match: ["castello", "castle"],
    bannerUrl: "https://images.unsplash.com/photo-1569959220744-ff553533f492?auto=format&fit=crop&w=1200&q=80",
    isGlutenFree: false,
    hasNearbyGf: true,
    glutenNotes: "Attrazione storica: per mangiare in sicurezza valuta locali dedicati o certificati GF nei dintorni.",
    nearbyThings: "Royal Mile, Victoria Street, Grassmarket e Camera Obscura.",
    nearbyShops: "Botteghe storiche su Victoria Street e locali con opzioni senza glutine in Old Town."
  },
  {
    match: ["frankenstein"],
    bannerUrl: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
    isGlutenFree: false,
    hasNearbyGf: true,
    glutenNotes: "Pub tematico: verifica direttamente con lo staff menu e opzioni senza glutine.",
    nearbyThings: "Greyfriars Kirkyard, National Museum of Scotland e Candlemaker Row.",
    nearbyShops: "Locali su George IV Bridge e Cowgate con opzioni GF da confermare al banco."
  }
];

function autoEnrichByAddress(title, category, location, customBanner = "") {
  const hay = `${title} ${location}`.toLowerCase();
  const hit = EDINBURGH_KB.find((entry) => entry.match.some((k) => hay.includes(k)));
  const isFood = ["pranzo", "cena", "pub"].includes(category);

  let autoBanner = DEFAULT_BANNER;
  if (hit && hit.bannerUrl) autoBanner = hit.bannerUrl;
  else if (hay.includes("castle") || hay.includes("castello")) {
    autoBanner = "https://images.unsplash.com/photo-1569959220744-ff553533f492?auto=format&fit=crop&w=1200&q=80";
  }

  return {
    bannerUrl: customBanner || autoBanner,
    isGlutenFree: hit ? hit.isGlutenFree : false,
    hasNearbyGf: hit ? hit.hasNearbyGf : isFood,
    glutenNotes: hit
      ? hit.glutenNotes
      : (isFood
          ? "Verifica menu senza glutine e gestione contaminazione crociata con il locale."
          : "Luogo non ristorativo: controlla i locali certificati GF lungo il tragitto."),
    nearbyThings: hit
      ? hit.nearbyThings
      : `Esplora i dintorni di ${location || "Old Town"}, punti panoramici e vie storiche di Edimburgo.`,
    nearbyShops: hit
      ? hit.nearbyShops
      : `Caffè, bakery e negozi nei pressi di ${location || "centro"} (verifica opzioni senza glutine).`
  };
}

function formatDayShort(isoDate) {
  const found = DAYS.find((d) => d.date === isoDate);
  return found ? found.short : (isoDate || "");
}

const STORAGE_KEY = "edinburgh_events_v6";
const SHARED_SIG_KEY = "edinburgh_shared_sig_v6";
const currentSharedSig = JSON.stringify(SHARED_EVENTS);
const savedSharedSig = localStorage.getItem(SHARED_SIG_KEY);

let events;
if (SHARED_EVENTS.length > 0 && savedSharedSig !== currentSharedSig) {
  events = [...SHARED_EVENTS];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  localStorage.setItem(SHARED_SIG_KEY, currentSharedSig);
} else {
  events = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [...SHARED_EVENTS];
}

let currentEventId = null;
let selectedMobileDay = DAYS[0].date;
let pendingPhotos = [];

function saveEvents() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    return true;
  } catch (err) {
    console.error("Errore salvataggio locale:", err);
    alert("Spazio del browser pieno: riduci il numero di foto locali o usa link da Google Drive.");
    return false;
  }
}

document.getElementById("copyGithubBtn").addEventListener("click", () => {
  const snippet = `const SHARED_EVENTS = ${JSON.stringify(events, null, 2)};`;
  navigator.clipboard.writeText(snippet).then(() => {
    alert("Copiato! Incollalo al posto di 'const SHARED_EVENTS = [];' in app.js e fai git push per aggiornarlo su tutti i dispositivi.");
  }).catch(() => {
    console.log(snippet);
    alert("Impossibile accedere agli appunti: il codice è stato stampato nella Console (F12).");
  });
});

function updateWidgets() {
  const tripStart = new Date("2026-12-30T00:00:00Z");
  const now = new Date();
  const diffDays = Math.ceil((tripStart - now) / (1000 * 60 * 60 * 24));
  const cdEl = document.getElementById("countdownWidget");
  if (diffDays > 0) cdEl.textContent = `-${diffDays} GIORNI`;
  else if (diffDays >= -5) cdEl.textContent = "IN VIAGGIO";
  else cdEl.textContent = "EDIMBURGO 26/27";

  const ukTime = new Intl.DateTimeFormat("it-IT", {
    timeZone: "Europe/London", hour: "2-digit", minute: "2-digit"
  }).format(now);
  document.getElementById("ukTimeWidget").textContent = `UK ${ukTime}`;
}

function renderHeroStats() {
  const posti = events.filter((e) => e.category === "posto").length;
  const food = events.filter((e) => ["pranzo", "cena", "pub"].includes(e.category)).length;
  const gf = events.filter((e) => e.isGlutenFree).length;
  document.getElementById("heroStats").innerHTML = `
    <span class="stat-pill">🏰 ${posti} POSTI</span>
    <span class="stat-pill">🕯️ ${food} LOCALI</span>
    <span class="stat-pill">🌾 ${gf} GF VERIFICATI</span>
  `;
}

function renderMobileDayPicker() {
  const picker = document.getElementById("mobileDayPicker");
  picker.innerHTML = "";
  DAYS.forEach((d) => {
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
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("active");
  const btn = document.querySelector(`.tab-btn[data-view="${viewName}"]`);
  if (btn) btn.classList.add("active");
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  if (btn.dataset.view) btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.querySelectorAll("[data-jump]").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.jump));
});

function timeToMinutes(t) {
  const [h, m] = (t || "12:00").split(":").map(Number);
  return h * 60 + m;
}

function renderCalendar() {
  const grid = document.getElementById("calendarGrid");
  grid.innerHTML = `<div class="cal-header">ORA</div>`;
  DAYS.forEach((d) => {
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

  DAYS.forEach((day) => {
    const col = document.createElement("div");
    const activeCls = day.date === selectedMobileDay ? "is-mobile-active" : "";
    col.className = `day-col day-col-desktop ${activeCls}`;
    for (let h = 0; h < 24; h++) {
      const slot = document.createElement("div");
      slot.className = "day-slot";
      col.appendChild(slot);
    }

    events
      .filter((ev) => ev.category !== "posto" && ev.startDay === day.date)
      .forEach((ev) => {
        const startMin = timeToMinutes(ev.startTime);
        let endMin = timeToMinutes(ev.endTime);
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

  const places = events.filter((e) => e.category === "posto");
  const foods = events.filter((e) => ["pranzo", "cena", "pub"].includes(e.category));

  if (places.length === 0) placesList.innerHTML = `<p class="empty-msg">Nessun luogo nell&rsquo;archivio. Premi &ldquo;+ Aggiungi&rdquo; per inserire la prima tappa.</p>`;
  if (foods.length === 0) foodList.innerHTML = `<p class="empty-msg">Nessun ristorante o pub nell&rsquo;archivio. Premi &ldquo;+ Aggiungi&rdquo; per inserirne uno.</p>`;

  places.forEach((ev) => {
    const bg = ev.bannerUrl || DEFAULT_BANNER;
    const card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = `
      <div class="card-thumb" style="background-image:url('${bg}')"></div>
      <div class="card-body">
        <span class="badge">${CAT_ICONS.posto} Posto da vedere</span>
        <div class="card-rule"></div>
        <h3>${ev.title}</h3>
        <p>${ev.location}</p>
        <span class="card-arrow">&rarr;</span>
      </div>
    `;
    card.addEventListener("click", () => openDetailModal(ev.id));
    placesList.appendChild(card);
  });

  foods.forEach((ev) => {
    const bg = ev.bannerUrl || DEFAULT_BANNER;
    const card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = `
      <div class="card-thumb" style="background-image:url('${bg}')"></div>
      <div class="card-body">
        <span class="badge">${CAT_ICONS[ev.category] || ""} ${ev.category}</span>
        ${ev.isGlutenFree ? '<span class="badge badge-gf">GF</span>' : ""}
        <div class="card-rule"></div>
        <h3>${ev.title}</h3>
        <p>${formatDayShort(ev.startDay)} ${ev.startTime || ""} &mdash; ${ev.location}</p>
        <span class="card-arrow">&rarr;</span>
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
  });
}

function createPhotoThumbElement(src, removableIndex = null, onRemove = null) {
  const wrap = document.createElement("div");
  wrap.className = "thumb-wrap";

  const img = document.createElement("img");
  img.src = src;
  img.alt = "Conferma prenotazione";
  img.addEventListener("click", () => {
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightbox").classList.remove("hidden");
  });

  img.onerror = () => {
    const link = document.createElement("a");
    link.href = src;
    link.target = "_blank";
    link.rel = "noopener";
    link.className = "drive-fallback-card";
    link.innerHTML = `<span>📄</span><span>Apri su Drive</span>`;
    img.replaceWith(link);
  };

  wrap.appendChild(img);

  if (removableIndex !== null && typeof onRemove === "function") {
    const del = document.createElement("button");
    del.type = "button";
    del.className = "thumb-remove";
    del.innerHTML = "&times;";
    del.addEventListener("click", () => onRemove(removableIndex));
    wrap.appendChild(del);
  }

  return wrap;
}

function openDetailModal(id) {
  const ev = events.find((e) => e.id === id);
  if (!ev) return;
  currentEventId = id;

  const enriched = autoEnrichByAddress(ev.title, ev.category, ev.location, ev.bannerUrl);
  document.getElementById("detailBanner").style.backgroundImage = `url('${enriched.bannerUrl}')`;
  document.getElementById("detailCategory").textContent = ev.category === "posto" ? "POSTO DA VEDERE" : ev.category.toUpperCase();
  document.getElementById("detailTitle").textContent = ev.title;

  const whenRow = document.getElementById("detailWhenRow");
  if (ev.category === "posto") {
    whenRow.classList.add("hidden");
  } else {
    whenRow.classList.remove("hidden");
    const sameDay = !ev.endDay || ev.endDay === ev.startDay;
    document.getElementById("detailWhenText").textContent = sameDay
      ? `${formatDayShort(ev.startDay)} • ${ev.startTime || ""} – ${ev.endTime || ""}`
      : `${formatDayShort(ev.startDay)} ${ev.startTime || ""} → ${formatDayShort(ev.endDay)} ${ev.endTime || ""}`;
  }
  document.getElementById("detailWhereText").textContent = ev.location;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.location || ev.title)}`;
  const linksDiv = document.getElementById("detailLinks");
  linksDiv.innerHTML = `<a href="${mapsUrl}" target="_blank" rel="noopener" class="btn-map">&#128506; Apri su Google Maps</a>`;
  if (ev.bookingUrl) {
    const href = /^https?:\/\//i.test(ev.bookingUrl) ? ev.bookingUrl : `https://${ev.bookingUrl}`;
    linksDiv.innerHTML += `<a href="${href}" target="_blank" rel="noopener" class="btn-booking">&#8599; Sito / Prenotazione</a>`;
  }

  const gfBox = document.getElementById("glutenSection");
  const isFood = ["pranzo", "cena", "pub"].includes(ev.category);
  if (isFood || ev.isGlutenFree) {
    gfBox.classList.remove("hidden");
    document.getElementById("detailGlutenText").textContent = ev.glutenNotes || enriched.glutenNotes;
  } else {
    gfBox.classList.add("hidden");
  }

  document.getElementById("detailNearbyThings").textContent = ev.nearbyThings || enriched.nearbyThings;
  document.getElementById("detailNearbyShops").textContent = ev.nearbyShops || enriched.nearbyShops;
  document.getElementById("detailGfPill").classList.toggle("hidden", !(ev.hasNearbyGf ?? enriched.hasNearbyGf));

  const photosDiv = document.getElementById("detailPhotos");
  photosDiv.innerHTML = "";
  if (ev.photos && ev.photos.length > 0) {
    document.getElementById("photosSection").classList.remove("hidden");
    ev.photos.forEach((src) => photosDiv.appendChild(createPhotoThumbElement(src)));
  } else {
    document.getElementById("photosSection").classList.add("hidden");
  }

  document.getElementById("detailModal").classList.remove("hidden");
}

document.getElementById("closeDetail").addEventListener("click", () => document.getElementById("detailModal").classList.add("hidden"));
document.getElementById("closeLightbox").addEventListener("click", () => document.getElementById("lightbox").classList.add("hidden"));

const photoUploadInput = document.getElementById("photoUpload");
const pendingPreview = document.getElementById("pendingPhotosPreview");

function compressImageFile(file, maxWidth = 1000, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(reader.result);
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function renderPendingPhotos() {
  pendingPreview.innerHTML = "";
  pendingPhotos.forEach((src, idx) => {
    pendingPreview.appendChild(
      createPhotoThumbElement(src, idx, (i) => {
        pendingPhotos.splice(i, 1);
        renderPendingPhotos();
      })
    );
  });
}

photoUploadInput.addEventListener("change", async () => {
  for (const file of photoUploadInput.files) {
    try {
      pendingPhotos.push(await compressImageFile(file));
    } catch (err) {
      console.error("Errore lettura foto:", err);
    }
  }
  photoUploadInput.value = "";
  renderPendingPhotos();
});

function extractDriveImageUrl(input) {
  const trimmed = input.trim();
  const match = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/) || trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (match) return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1200`;
  if (/^[a-zA-Z0-9_-]{15,}$/.test(trimmed)) return `https://drive.google.com/thumbnail?id=${trimmed}&sz=w1200`;
  return trimmed;
}

document.getElementById("pickDrivePhotoBtn").addEventListener("click", () => {
  if (!driveAccessToken) {
    requestDriveLogin(() => {
      document.getElementById("drivePhotoInput").value = "";
      document.getElementById("drivePhotoModal").classList.remove("hidden");
    });
    return;
  }
  document.getElementById("drivePhotoInput").value = "";
  document.getElementById("drivePhotoModal").classList.remove("hidden");
});

document.getElementById("closeDrivePhotoModal").addEventListener("click", () => {
  document.getElementById("drivePhotoModal").classList.add("hidden");
});

document.getElementById("confirmDrivePhotoBtn").addEventListener("click", () => {
  const url = extractDriveImageUrl(document.getElementById("drivePhotoInput").value);
  if (url) {
    pendingPhotos.push(url);
    renderPendingPhotos();
  }
  document.getElementById("drivePhotoModal").classList.add("hidden");
});

const categorySelect = document.getElementById("category");
const dateTimeFields = document.getElementById("dateTimeFields");
const startDayInput = document.getElementById("startDay");
const endDayInput = document.getElementById("endDay");

function syncDateTimeRequired(isPlace) {
  dateTimeFields.style.display = isPlace ? "none" : "block";
  ["startDay", "startTime", "endDay", "endTime"].forEach((id) => {
    document.getElementById(id).required = !isPlace;
  });
}

categorySelect.addEventListener("change", () => syncDateTimeRequired(categorySelect.value === "posto"));
startDayInput.addEventListener("change", () => { endDayInput.value = startDayInput.value; });

function openNewEventModal() {
  document.getElementById("eventForm").reset();
  document.getElementById("eventId").value = "";
  document.getElementById("formHeading").textContent = "Nuovo Evento";
  document.getElementById("category").value = "evento";
  syncDateTimeRequired(false);
  pendingPhotos = [];
  renderPendingPhotos();
  document.getElementById("formModal").classList.remove("hidden");
}

document.getElementById("openAddModal").addEventListener("click", openNewEventModal);

// === MENU A TENDINA MOBILE ===
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mainNavTabs = document.getElementById("mainNavTabs");

if (mobileMenuBtn && mainNavTabs) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mainNavTabs.classList.toggle("is-open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenuBtn.innerHTML = isOpen ? "&times; Chiudi" : "&#9776; Menu";
  });

  // Chiude automaticamente la tendina quando scegli una sezione o azione
  mainNavTabs.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      mainNavTabs.classList.remove("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.innerHTML = "&#9776; Menu";
    });
  });
}

const openAddModalMobile = document.getElementById("openAddModalMobile");
if (openAddModalMobile) {
  openAddModalMobile.addEventListener("click", openNewEventModal);
}

document.getElementById("heroAddBtn").addEventListener("click", openNewEventModal);
document.getElementById("closeForm").addEventListener("click", () => document.getElementById("formModal").classList.add("hidden"));

document.getElementById("editEventBtn").addEventListener("click", () => {
  const ev = events.find((e) => e.id === currentEventId);
  if (!ev) return;
  document.getElementById("detailModal").classList.add("hidden");
  document.getElementById("formHeading").textContent = "Modifica Evento";
  document.getElementById("eventId").value = ev.id;
  document.getElementById("title").value = ev.title;
  document.getElementById("category").value = ev.category;
  document.getElementById("location").value = ev.location;
  document.getElementById("startDay").value = ev.startDay || "2026-12-30";
  document.getElementById("startTime").value = ev.startTime || "13:00";
  document.getElementById("endDay").value = ev.endDay || ev.startDay || "2026-12-30";
  document.getElementById("endTime").value = ev.endTime || "14:30";
  document.getElementById("bookingUrl").value = ev.bookingUrl || "";
  document.getElementById("bannerUrl").value = ev.bannerUrl || "";
  syncDateTimeRequired(ev.category === "posto");
  pendingPhotos = [...(ev.photos || [])];
  renderPendingPhotos();
  document.getElementById("formModal").classList.remove("hidden");
});

document.getElementById("deleteEventBtn").addEventListener("click", () => {
  events = events.filter((e) => e.id !== currentEventId);
  saveEvents();
  document.getElementById("detailModal").classList.add("hidden");
  renderAll();
});

document.getElementById("eventForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("eventId").value || `ev-${Date.now()}`;
  const existing = events.find((ev) => ev.id === id);

  const title = document.getElementById("title").value.trim();
  const category = document.getElementById("category").value;
  const location = document.getElementById("location").value.trim();
  const customBanner = document.getElementById("bannerUrl").value.trim();
  const enriched = autoEnrichByAddress(title, category, location, customBanner);

  const eventData = {
    id,
    title,
    category,
    location,
    startDay: startDayInput.value,
    startTime: document.getElementById("startTime").value,
    endDay: endDayInput.value,
    endTime: document.getElementById("endTime").value,
    bookingUrl: document.getElementById("bookingUrl").value.trim(),
    bannerUrl: enriched.bannerUrl,
    isGlutenFree: enriched.isGlutenFree,
    hasNearbyGf: enriched.hasNearbyGf,
    glutenNotes: enriched.glutenNotes,
    nearbyThings: enriched.nearbyThings,
    nearbyShops: enriched.nearbyShops,
    photos: [...pendingPhotos]
  };

  if (existing) events = events.map((ev) => (ev.id === id ? eventData : ev));
  else events.push(eventData);

  if (!saveEvents()) return;
  if (eventData.startDay && eventData.category !== "posto") selectedMobileDay = eventData.startDay;
  document.getElementById("formModal").classList.add("hidden");
  renderAll();
});

const GOOGLE_CLIENT_ID = "427051481666-73cemtu0akca7l9ujb8f0gusmlcok6mc.apps.googleusercontent.com";
const DRIVE_FILE_NAME = "edimburgo-2026.json";
const DRIVE_SCOPES = "https://www.googleapis.com/auth/drive.file";

let tokenClient;
let driveAccessToken = null;
let driveFileId = null;
let pendingDriveCallback = null;

function initGoogleDrive() {
  if (!window.google || !google.accounts) return false;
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
      if (typeof pendingDriveCallback === "function") {
        const cb = pendingDriveCallback;
        pendingDriveCallback = null;
        cb();
      }
    }
  });
  return true;
}

function requestDriveLogin(onSuccess) {
  pendingDriveCallback = onSuccess || null;
  if (!tokenClient && !initGoogleDrive()) {
    if (typeof onSuccess === "function") onSuccess();
    return;
  }
  tokenClient.requestAccessToken({ prompt: "consent" });
}

document.getElementById("driveConnectBtn").addEventListener("click", () => requestDriveLogin());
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
    alert(`Errore durante il salvataggio su Drive (HTTP ${res.status}). Verifica che Google Drive API sia abilitata nel progetto.`);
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