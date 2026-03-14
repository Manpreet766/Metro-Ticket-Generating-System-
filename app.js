/* =============================================
   METRO TICKET GENERATING SYSTEM — app.js
   ============================================= */

// ===== DATA =====

const LINES = [
  {
    name: "Yellow Line", color: "#FACC15",
    stations: ["Samaypur Badli","Rohini Sector 18-19","Haiderpur Badli Mor","Jahangirpuri","Adarsh Nagar","Azadpur","Model Town","GTB Nagar","Vishwa Vidyalaya","Vidhan Sabha","Civil Lines","Kashmere Gate","Chandni Chowk","Chawri Bazar","New Delhi","Rajiv Chowk","Patel Chowk","Central Secretariat","Udyog Bhawan","Lok Kalyan Marg","Jor Bagh","INA","AIIMS","Green Park","Hauz Khas","Malviya Nagar","Saket","Qutab Minar","Chhatarpur","Sultanpur","Ghitorni","Arjan Garh","Guru Dronacharya","Sikanderpur","MG Road","IFFCO Chowk","Huda City Centre"]
  },
  {
    name: "Blue Line", color: "#3B82F6",
    stations: ["Dwarka Sector 21","Dwarka Sector 8","Dwarka Sector 9","Dwarka Sector 10","Dwarka Sector 11","Dwarka Sector 12","Dwarka Sector 13","Dwarka Sector 14","Dwarka","Dwarka Mor","Nawada","Uttam Nagar West","Uttam Nagar East","Janakpuri West","Janakpuri East","Tilak Nagar","Subhash Nagar","Tagore Garden","Rajouri Garden","Ramesh Nagar","Moti Nagar","Kirti Nagar","Shadipur","Patel Nagar","Rajendra Place","Karol Bagh","Jhandewalan","Ramakrishna Ashram Marg","Rajiv Chowk","Barakhamba Road","Mandi House","Supreme Court","Pragati Maidan","Indraprastha","Yamuna Bank","Akshardham","Mayur Vihar Phase-1","Mayur Vihar Pocket-1","New Ashok Nagar","Noida Sector 15","Noida Sector 16","Noida Sector 18","Botanical Garden","Noida City Centre","Golf Course","Noida Sector 34","Noida Sector 52","Noida Sector 61","Noida Sector 59","Noida Sector 62","Noida Electronic City"]
  },
  {
    name: "Red Line", color: "#EF4444",
    stations: ["Rithala","Rohini West","Rohini East","Pitam Pura","Kohat Enclave","Netaji Subhash Place","Keshav Puram","Kanhaiya Nagar","Inderlok","Shastri Nagar","Pratap Nagar","Pulbangash","Tis Hazari","Kashmere Gate","Shastri Park","Seelampur","Welcome","Shahdara","Mansarovar Park","Jhilmil","Dilshad Garden","Major Mohit Sharma Rajendra Nagar","Shaheed Nagar","Raj Bagh","Shyam Park","Mohan Nagar","Arthala","Hindon River","Raj Nagar Extension","Duhai","Duhai Depot","Muradnagar","Modi Nagar South","Modi Nagar North","Modinagar East","Shatabdi Nagar","Meerut South","Partapur","Rithani","Begumpul","Meerut Central","Bhaisali","Meerut North","Modipuram"]
  },
  {
    name: "Green Line", color: "#22C55E",
    stations: ["Inderlok","Ashok Park Main","Satguru Ram Singh Marg","Kirti Nagar","Shadipur","Patel Nagar","Rajendra Place","Naraina Vihar","Delhi Cantt","Durgabai Deshmukh South Campus","Sir Vishweshwaraiah Moti Bagh","Bhikaji Cama Place","Sarojini Nagar","INA"]
  },
  {
    name: "Violet Line", color: "#8B5CF6",
    stations: ["Kashmere Gate","Lal Quila","Jama Masjid","Delhi Gate","ITO","Mandi House","Janpath","Central Secretariat","Khan Market","Jawaharlal Nehru Stadium","Jangpura","Lajpat Nagar","Moolchand","Kailash Colony","Nehru Place","Kalkaji Mandir","Govind Puri","Harkesh Nagar Okhla","Jasola Apollo","Sarita Vihar","Mohan Estate","Tughlakabad","Badarpur Border","Sarai","NHPC Chowk","Mewla Maharajpur","Sector 28 Faridabad","Bad Pur","Escorts Mujesar","Sant Surdas","Raja Nahar Singh"]
  },
  {
    name: "Pink Line", color: "#EC4899",
    stations: ["Majlis Park","Azadpur","Shalimar Bagh","Netaji Subhash Place","Shakurpur","Punjabi Bagh West","ESI Hospital","Rajouri Garden","Mayapuri","Naraina Vihar","Delhi Cantt","Durgabai Deshmukh South Campus","Sir Vishweshwaraiah Moti Bagh","Bhikaji Cama Place","Sarojini Nagar","INA","South Extension","Lajpat Nagar","Vinobapuri","Ashram","Hazrat Nizamuddin","Mayur Vihar Phase-1","Trilokpuri Sanjay Lake","East Vinod Nagar Mayur Vihar-2","Mandawali West Vinod Nagar","IP Extension","Anand Vihar","Karkarduma","Karkarduma Court","Krishna Nagar","East Azad Nagar","Welcome","Jaffrabad","Maujpur-Babarpur","Gokulpuri","Johri Enclave","Shiv Vihar"]
  },
  {
    name: "Magenta Line", color: "#D946EF",
    stations: ["Janakpuri West","Dabri Mor-Janakpuri South","Dashrath Puri","Palam","Sadar Bazar Cantonment","Terminal 1 IGI Airport","Shankar Vihar","Vasant Vihar","Munirka","RK Puram","IIT Delhi","Hauz Khas","Panchsheel Park","Chirag Delhi","Greater Kailash","Nehru Enclave","Kalkaji Mandir","Okhla NSIC","Sukhdev Vihar","Jamia Millia Islamia","Okhla Vihar","Jasola Vihar Shaheen Bagh","Kalindi Kunj","Okhla Bird Sanctuary","Botanical Garden"]
  },
  {
    name: "Airport Express", color: "#06B6D4",
    stations: ["New Delhi","Shivaji Stadium","Dhaula Kuan","Delhi Aerocity","IGI Airport","Dwarka Sector 21"]
  },
  {
    name: "Grey Line", color: "#6B7280",
    stations: ["Dwarka","Nangli","Najafgarh","Dhansa Bus Stand"]
  }
];

// Flatten all stations for dropdowns
const ALL_STATIONS = [...new Set(LINES.flatMap(l => l.stations))].sort();

// Fare slabs (by stop distance)
const FARE_SLABS = [
  { max: 2,  fare: 10 },
  { max: 5,  fare: 20 },
  { max: 12, fare: 30 },
  { max: 21, fare: 40 },
  { max: 32, fare: 50 },
  { max: Infinity, fare: 60 }
];

const TYPE_MULTIPLIER = { single: 1, return: 1.8, day: 4.5, weekly: 20, monthly: 75 };
const TYPE_LABELS = { single: "Single Journey", return: "Return", day: "Day Pass", weekly: "7-Day Pass", monthly: "Monthly Pass" };
const CAT_DISCOUNT = { adult: 0, student: 0.20, senior: 0.50, disabled: 0.75 };
const CAT_LABELS = { adult: "Adult", student: "Student", senior: "Senior Citizen", disabled: "Differently Abled" };

// App state
let pax = 1;
let selectedCat = "adult";
let allTickets = [];

// ===== INIT =====
window.addEventListener("DOMContentLoaded", () => {
  populateStations();
  setDefaultDate();
  buildRoutesPage();
  buildFareTable();
  updateAdminStats();
});

function populateStations() {
  const fromSel = document.getElementById("from-station");
  const toSel = document.getElementById("to-station");
  ALL_STATIONS.forEach(s => {
    fromSel.innerHTML += `<option value="${s}">${s}</option>`;
    toSel.innerHTML += `<option value="${s}">${s}</option>`;
  });
}

function setDefaultDate() {
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("travel-date").value = today;
  document.getElementById("travel-date").min = today;
}

// ===== NAVIGATION =====
function showPage(name) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
  document.getElementById("page-" + name).classList.add("active");
  document.querySelectorAll(".nav-link").forEach(l => {
    if (l.textContent.toLowerCase().includes(name.replace("-","").replace("booking","book").replace("history","my").replace("routes","route").replace("admin","admin"))) {
      l.classList.add("active");
    }
  });
  if (name === "history") renderHistory();
  if (name === "admin") renderAdmin();
}

// ===== FORM CONTROLS =====
function swapStations() {
  const from = document.getElementById("from-station");
  const to = document.getElementById("to-station");
  const tmp = from.value;
  from.value = to.value;
  to.value = tmp;
  updateFare();
}

function changePax(delta) {
  pax = Math.max(1, Math.min(10, pax + delta));
  document.getElementById("pax-display").textContent = pax;
  updateFare();
}

function selectCat(el, cat) {
  selectedCat = cat;
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  el.classList.add("active");
  updateFare();
}

function selectPayment(el) {
  document.querySelectorAll(".pay-option").forEach(p => p.classList.remove("active"));
  el.classList.add("active");
  const val = el.querySelector("input").value;
  document.getElementById("upi-field").style.display = val === "upi" ? "block" : "none";
}

// ===== FARE CALCULATION =====
function getLineBetween(from, to) {
  for (const line of LINES) {
    if (line.stations.includes(from) && line.stations.includes(to)) return line;
  }
  // Check interchange
  for (const lineA of LINES) {
    if (!lineA.stations.includes(from)) continue;
    for (const lineB of LINES) {
      if (!lineB.stations.includes(to)) continue;
      // Find interchange
      const interchange = lineA.stations.find(s => lineB.stations.includes(s));
      if (interchange) return { name: lineA.name + " → " + lineB.name, color: lineA.color, interchange, lineA, lineB };
    }
  }
  return null;
}

function getStopDistance(line, from, to) {
  const idx1 = line.stations.indexOf(from);
  const idx2 = line.stations.indexOf(to);
  if (idx1 < 0 || idx2 < 0) return 0;
  return Math.abs(idx1 - idx2);
}

function calcFare(stops) {
  for (const slab of FARE_SLABS) {
    if (stops <= slab.max) return slab.fare;
  }
  return 60;
}

function updateFare() {
  const from = document.getElementById("from-station").value;
  const to = document.getElementById("to-station").value;
  const type = document.getElementById("ticket-type").value;

  if (!from || !to || from === to) {
    document.getElementById("fare-empty").classList.remove("hidden");
    document.getElementById("fare-content").classList.add("hidden");
    updateRouteViz(null, null);
    return;
  }

  const lineData = getLineBetween(from, to);
  let stops, lineName, lineColor;

  if (!lineData) {
    document.getElementById("fare-empty").classList.remove("hidden");
    document.getElementById("fare-content").classList.add("hidden");
    return;
  }

  if (lineData.interchange) {
    const stops1 = getStopDistance(lineData.lineA, from, lineData.interchange);
    const stops2 = getStopDistance(lineData.lineB, lineData.interchange, to);
    stops = stops1 + stops2;
    lineName = lineData.name;
    lineColor = lineData.color;
  } else {
    stops = getStopDistance(lineData, from, to);
    lineName = lineData.name;
    lineColor = lineData.color;
  }

  const baseFare = calcFare(stops);
  const typeM = TYPE_MULTIPLIER[type] || 1;
  const discount = CAT_DISCOUNT[selectedCat] || 0;
  const perPax = Math.round(baseFare * typeM * (1 - discount));
  const total = perPax * pax;
  const discAmt = Math.round(baseFare * typeM * discount) * pax;
  const estKm = stops * 1.5 + 2;
  const estMin = stops * 3 + 5;

  document.getElementById("fare-empty").classList.add("hidden");
  document.getElementById("fare-content").classList.remove("hidden");

  document.getElementById("fare-total").textContent = "₹" + total;
  document.getElementById("fb-base").textContent = "₹" + baseFare;
  document.getElementById("fb-pax").textContent = "×" + pax;
  document.getElementById("fb-type").textContent = TYPE_LABELS[type] || type;
  document.getElementById("fb-disc").textContent = discount > 0 ? "−₹" + discAmt : "None";
  document.getElementById("fb-disc-row").style.display = discount > 0 ? "flex" : "none";
  document.getElementById("fb-total").textContent = "₹" + total;
  document.getElementById("meta-line").textContent = lineName;
  document.getElementById("meta-dur").textContent = "~" + estMin + " mins";
  document.getElementById("meta-dist").textContent = "~" + estKm.toFixed(1) + " km";

  updateRouteViz(lineData, from, to);
}

function updateRouteViz(lineData, from, to) {
  const container = document.getElementById("route-viz");
  if (!lineData || !from || !to) {
    container.innerHTML = '<p class="route-empty-text">Choose stations to view route</p>';
    return;
  }

  let allStops = [];
  if (lineData.interchange) {
    const fromIdx = lineData.lineA.stations.indexOf(from);
    const intIdx = lineData.lineA.stations.indexOf(lineData.interchange);
    const subA = lineData.lineA.stations.slice(Math.min(fromIdx, intIdx), Math.max(fromIdx, intIdx) + 1);
    if (fromIdx > intIdx) subA.reverse();
    const intIdx2 = lineData.lineB.stations.indexOf(lineData.interchange);
    const toIdx = lineData.lineB.stations.indexOf(to);
    const subB = lineData.lineB.stations.slice(Math.min(intIdx2, toIdx), Math.max(intIdx2, toIdx) + 1);
    if (intIdx2 > toIdx) subB.reverse();
    allStops = [...new Set([...subA, ...subB])];
  } else {
    const fromIdx = lineData.stations.indexOf(from);
    const toIdx = lineData.stations.indexOf(to);
    allStops = lineData.stations.slice(Math.min(fromIdx, toIdx), Math.max(fromIdx, toIdx) + 1);
    if (fromIdx > toIdx) allStops.reverse();
  }

  const MAX_SHOW = 7;
  let display = allStops;
  let truncated = false;
  if (allStops.length > MAX_SHOW) {
    display = [allStops[0], allStops[1], "...", allStops[allStops.length - 2], allStops[allStops.length - 1]];
    truncated = true;
  }

  const color = lineData.color || "#3b82f6";
  let html = '<div class="route-stops">';
  display.forEach((stop, i) => {
    const isFirst = i === 0, isLast = i === display.length - 1;
    const isHighlight = stop === from || stop === to;
    const isDots = stop === "...";
    if (isDots) {
      html += `<div class="route-connector" style="border-color: ${color}44;"></div>`;
      html += `<div class="route-stop"><span style="font-size:11px;color:var(--text-muted);padding:2px 0 2px 20px;">${allStops.length - 4} more stops</span></div>`;
      html += `<div class="route-connector" style="border-color: ${color}44;"></div>`;
    } else {
      html += `<div class="route-stop">
        <div class="route-stop-dot" style="border-color:${color}; background:${isHighlight ? color : 'transparent'};"></div>
        <span class="route-stop-name${isHighlight ? ' highlight' : ''}" style="${isHighlight ? `color:${color};` : ''}">${stop}</span>
      </div>`;
      if (i < display.length - 1 && display[i+1] !== "...") {
        html += `<div class="route-connector" style="border-color:${color}44;"></div>`;
      }
    }
  });
  html += '</div>';
  container.innerHTML = html;
}

// ===== BOOKING =====
function processBooking() {
  const from = document.getElementById("from-station").value;
  const to = document.getElementById("to-station").value;
  const name = document.getElementById("passenger-name").value.trim();
  const phone = document.getElementById("passenger-phone").value.trim();
  const email = document.getElementById("passenger-email").value.trim();
  const date = document.getElementById("travel-date").value;
  const time = document.getElementById("travel-time").value;
  const type = document.getElementById("ticket-type").value;
  const idType = document.getElementById("id-type").value;
  const idNum = document.getElementById("id-number").value.trim();

  const errEl = document.getElementById("error-banner");

  const showErr = (msg) => {
    errEl.textContent = msg;
    errEl.classList.remove("hidden");
    errEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    setTimeout(() => errEl.classList.add("hidden"), 5000);
  };

  if (!from || !to) return showErr("Please select both origin and destination stations.");
  if (from === to) return showErr("Origin and destination cannot be the same station.");
  if (!getLineBetween(from, to)) return showErr("No direct or interchange route found between selected stations.");
  if (!name) return showErr("Please enter the passenger's full name.");
  if (!phone || phone.replace(/\D/g, "").length < 10) return showErr("Please enter a valid 10-digit mobile number.");
  if (!email || !email.includes("@")) return showErr("Please enter a valid email address.");
  if (!date) return showErr("Please select a travel date.");
  if (!idNum) return showErr("Please enter the ID document number.");

  errEl.classList.add("hidden");

  const lineData = getLineBetween(from, to);
  let stops;
  if (lineData.interchange) {
    const stops1 = getStopDistance(lineData.lineA, from, lineData.interchange);
    const stops2 = getStopDistance(lineData.lineB, lineData.interchange, to);
    stops = stops1 + stops2;
  } else {
    stops = getStopDistance(lineData, from, to);
  }

  const baseFare = calcFare(stops);
  const typeM = TYPE_MULTIPLIER[type] || 1;
  const discount = CAT_DISCOUNT[selectedCat] || 0;
  const perPax = Math.round(baseFare * typeM * (1 - discount));
  const total = perPax * pax;

  const ticketId = "TKT-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2,5).toUpperCase();

  const ticket = {
    id: ticketId,
    from, to,
    name, phone, email,
    date, time,
    type,
    typeLabel: TYPE_LABELS[type],
    pax,
    category: selectedCat,
    categoryLabel: CAT_LABELS[selectedCat],
    idType, idNum,
    fare: total,
    baseFare,
    line: lineData.name || lineData.name,
    lineColor: lineData.color,
    createdAt: new Date().toISOString()
  };

  allTickets.unshift(ticket);
  showTicketModal(ticket);
}

// ===== MODAL =====
function showTicketModal(t) {
  document.getElementById("et-from").textContent = t.from;
  document.getElementById("et-to").textContent = t.to;
  document.getElementById("et-type").textContent = t.typeLabel;
  document.getElementById("et-name").textContent = t.name;
  document.getElementById("et-date").textContent = new Date(t.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  document.getElementById("et-time").textContent = t.time || "—";
  document.getElementById("et-pax").textContent = t.pax + (t.pax === 1 ? " person" : " persons");
  document.getElementById("et-id").textContent = t.id;
  document.getElementById("et-amount").textContent = "₹" + t.fare;
  document.getElementById("modal-sub-text").textContent = `Ticket ${t.id} will be sent to ${t.email}`;
  generateBarcode(t.id);
  document.getElementById("modal-overlay").classList.remove("hidden");
}

function generateBarcode(id) {
  const bars = document.getElementById("barcode-bars");
  bars.innerHTML = "";
  const seed = id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const rng = (s) => { let x = Math.sin(s) * 10000; return x - Math.floor(x); };
  for (let i = 0; i < 60; i++) {
    const w = rng(seed + i) > 0.5 ? 3 : 1.5;
    const h = 20 + Math.floor(rng(seed + i + 100) * 16);
    const bar = document.createElement("div");
    bar.className = "barcode-bar";
    bar.style.cssText = `width:${w}px;height:${h}px;flex-shrink:0;`;
    bars.appendChild(bar);
  }
  document.getElementById("et-barcode-text").textContent = id.replace("TKT-", "").padEnd(24, "0");
}

function closeModal(e) {
  if (e.target === document.getElementById("modal-overlay")) {
    document.getElementById("modal-overlay").classList.add("hidden");
  }
}

function closeModalBtn() {
  document.getElementById("modal-overlay").classList.add("hidden");
}

function printTicket() {
  window.print();
}

// ===== HISTORY PAGE =====
function renderHistory() {
  const filtered = getFilteredTickets();
  const grid = document.getElementById("history-grid");
  const empty = document.getElementById("history-empty");

  if (!filtered.length) {
    grid.innerHTML = "";
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  grid.innerHTML = filtered.map(t => `
    <div class="ticket-card">
      <div class="ticket-card-top">
        <div class="ticket-route">${t.from} → ${t.to}</div>
        <span class="ticket-type-badge">${t.typeLabel}</span>
      </div>
      <div class="ticket-card-body">
        <div class="tc-field"><div class="tc-field-label">Passenger</div><div class="tc-field-val">${t.name}</div></div>
        <div class="tc-field"><div class="tc-field-label">Date</div><div class="tc-field-val">${new Date(t.date).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}</div></div>
        <div class="tc-field"><div class="tc-field-label">Passengers</div><div class="tc-field-val">${t.pax} person${t.pax > 1 ? "s" : ""}</div></div>
        <div class="tc-field"><div class="tc-field-label">Category</div><div class="tc-field-val">${t.categoryLabel}</div></div>
        <div class="tc-field"><div class="tc-field-label">Line</div><div class="tc-field-val" style="color:${t.lineColor};">${t.line}</div></div>
        <div class="tc-field"><div class="tc-field-label">Time</div><div class="tc-field-val">${t.time}</div></div>
      </div>
      <div class="ticket-card-footer">
        <span class="ticket-id">${t.id}</span>
        <span class="ticket-amount">₹${t.fare}</span>
      </div>
    </div>
  `).join("");
}

function getFilteredTickets() {
  const search = (document.getElementById("history-search")?.value || "").toLowerCase();
  const filter = document.getElementById("history-filter")?.value || "all";
  return allTickets.filter(t => {
    const matchSearch = !search ||
      t.id.toLowerCase().includes(search) ||
      t.from.toLowerCase().includes(search) ||
      t.to.toLowerCase().includes(search) ||
      t.name.toLowerCase().includes(search);
    const matchFilter = filter === "all" || t.type === filter;
    return matchSearch && matchFilter;
  });
}

function filterHistory() { renderHistory(); }

// ===== ROUTES PAGE =====
function buildRoutesPage() {
  const grid = document.querySelector(".lines-grid");
  if (!grid) return;
  grid.innerHTML = LINES.map(l => `
    <div class="line-card">
      <div class="line-card-header" style="border-bottom:1px solid ${l.color}22;">
        <div class="line-color-dot" style="background:${l.color};"></div>
        <span class="line-name" style="color:${l.color};">${l.name}</span>
        <span class="line-count">${l.stations.length} stations</span>
      </div>
      <div class="line-stations">
        ${l.stations.slice(0, 8).map(s => `<span class="station-pill">${s}</span>`).join("")}
        ${l.stations.length > 8 ? `<span class="station-pill" style="color:var(--accent);">+${l.stations.length - 8} more</span>` : ""}
      </div>
    </div>
  `).join("");
}

function buildFareTable() {
  const tbody = document.getElementById("fare-table-body");
  if (!tbody) return;
  const ranges = ["1–2 stops","3–5 stops","6–12 stops","13–21 stops","22–32 stops","33+ stops"];
  const fares = FARE_SLABS.map(s => s.fare);
  tbody.innerHTML = ranges.map((r, i) => {
    const base = fares[i];
    return `<tr>
      <td>${r} (~${FARE_SLABS[i].max < Infinity ? FARE_SLABS[i].max * 1.5 : "32+"}km)</td>
      <td>₹${base}</td>
      <td>₹${Math.round(base * 0.8)}</td>
      <td>₹${Math.round(base * 0.5)}</td>
      <td>₹${Math.round(base * 0.25)}</td>
    </tr>`;
  }).join("");
}

// ===== ADMIN PAGE =====
function updateAdminStats() {
  const statsEl = document.getElementById("admin-stats");
  if (!statsEl) return;
  const total = allTickets.length;
  const revenue = allTickets.reduce((sum, t) => sum + t.fare, 0);
  const today = new Date().toISOString().split("T")[0];
  const todayCount = allTickets.filter(t => t.date === today).length;
  const avgFare = total ? Math.round(revenue / total) : 0;

  statsEl.innerHTML = `
    <div class="stat-card"><div class="stat-label">Total Tickets</div><div class="stat-value blue">${total}</div><div class="stat-delta">All time</div></div>
    <div class="stat-card"><div class="stat-label">Total Revenue</div><div class="stat-value green">₹${revenue.toLocaleString()}</div><div class="stat-delta">All time</div></div>
    <div class="stat-card"><div class="stat-label">Today's Bookings</div><div class="stat-value amber">${todayCount}</div><div class="stat-delta">${today}</div></div>
    <div class="stat-card"><div class="stat-label">Avg Fare</div><div class="stat-value red">₹${avgFare}</div><div class="stat-delta">Per ticket</div></div>
  `;
}

function renderAdmin() {
  updateAdminStats();

  const wrap = document.getElementById("admin-table-wrap");
  if (!allTickets.length) {
    wrap.innerHTML = "<p style='color:var(--text-muted);font-size:13px;'>No bookings yet.</p>";
  } else {
    wrap.innerHTML = `<div style="overflow-x:auto;"><table class="admin-table">
      <thead><tr><th>Ticket ID</th><th>Route</th><th>Passenger</th><th>Type</th><th>Fare</th><th>Date</th></tr></thead>
      <tbody>
        ${allTickets.map(t => `<tr>
          <td style="font-family:monospace;font-size:11px;">${t.id}</td>
          <td>${t.from.split(" ").slice(0,2).join(" ")} → ${t.to.split(" ").slice(0,2).join(" ")}</td>
          <td>${t.name}</td>
          <td>${t.typeLabel}</td>
          <td style="color:var(--accent);font-weight:600;">₹${t.fare}</td>
          <td>${new Date(t.date).toLocaleDateString("en-IN",{day:"2-digit",month:"short"})}</td>
        </tr>`).join("")}
      </tbody>
    </table></div>`;
  }

  const revEl = document.getElementById("revenue-bars");
  const typeRevenue = {};
  allTickets.forEach(t => { typeRevenue[t.typeLabel] = (typeRevenue[t.typeLabel] || 0) + t.fare; });
  const maxRev = Math.max(...Object.values(typeRevenue), 1);

  if (!Object.keys(typeRevenue).length) {
    revEl.innerHTML = "<p style='color:var(--text-muted);font-size:13px;'>No data yet.</p>";
  } else {
    revEl.innerHTML = Object.entries(typeRevenue).map(([label, val]) => `
      <div class="rev-bar-item">
        <span class="rev-bar-label">${label}</span>
        <div class="rev-bar-track"><div class="rev-bar-fill" style="width:${Math.round(val/maxRev*100)}%"></div></div>
        <span class="rev-bar-val">₹${val}</span>
      </div>
    `).join("");
  }
}
