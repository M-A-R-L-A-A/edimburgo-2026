const DAYS = [
  { date: "2026-12-30", label: "Mer 30 Dic" },
  { date: "2026-12-31", label: "Gio 31 Dic" },
  { date: "2027-01-01", label: "Ven 1 Gen" },
  { date: "2027-01-02", label: "Sab 2 Gen" },
  { date: "2027-01-03", label: "Dom 3 Gen" },
  { date: "2027-01-04", label: "Lun 4 Gen" }
];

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
    bannerUrl: "",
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
    bannerUrl: "",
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

function saveEvents() {
  localStorage.setItem("edinburgh_events_v2", JSON.stringify(events));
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

  // Angolo vuoto
  grid.innerHTML += `<div class="cal-header">Ora</div>`;
  DAYS.forEach(d => {
    grid.innerHTML += `<div class="cal-header">${d.label}</div>`;
  });

  // Colonna ore
  const timeCol = document.createElement("div");
  timeCol.className = "time-col";
  for (let h = 0; h < 24; h++) {
    const cell = document.createElement("div");
    cell.className = "hour-cell";
    cell.textContent = `${String(h).padStart(2, "0")}:00`;
    timeCol.appendChild(cell);
  }
  grid.appendChild(timeCol);

  // Colonne giorni
  DAYS.forEach(day => {
    const col = document.createElement("div");
    col.className = "day-col";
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
      block.textContent = ev.title;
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
    if (ev.category === "posto") {
      const card = document.createElement("div");
      card.className = "item-card";
      card.innerHTML = `
        <span class="badge">Posto da vedere</span>
        <h3>${ev.title}</h3>
        <p>${ev.location}</p>
      `;
      card.addEventListener("click", () => openDetailModal(ev.id));
      placesList.appendChild(card);
    } else if (["pranzo", "cena", "pub"].includes(ev.category)) {
      const card = document.createElement("div");
      card.className = "item-card";
      card.innerHTML = `
        <span class="badge">${ev.category}</span>
        ${ev.isGlutenFree ? '<span class="badge badge-gf">GF</span>' : ''}
        <h3>${ev.title}</h3>
        <p>${ev.startDay || ""} ${ev.startTime || ""} — ${ev.location}</p>
      `;
      card.addEventListener("click", () => {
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
  if (ev.category === "posto") {
    meta.textContent = ev.location;
  } else {
    meta.textContent = `${ev.startDay} ${ev.startTime} → ${ev.endDay} ${ev.endTime} | ${ev.location}`;
  }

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
  dateTimeFields.style.display = "none";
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
  renderCalendar();
  renderLists();
}

renderAll();