# 🚇 Metro Ticket Generating System

A full-stack front-end web application that simulates a complete metro ticketing portal — styled as a ServiceNow-style catalog item. Built with pure **HTML**, **CSS**, and **Vanilla JavaScript** — no frameworks, no dependencies (except Google Fonts).

---

## 📁 Project Structure

```
metro-ticket-system/
├── index.html      → Main HTML (all 4 pages)
├── style.css       → Full dark-theme stylesheet
├── app.js          → All application logic
└── README.md       → This file
```

---

## ✨ Features

### 🎫 Book Ticket Page
- Select from **9 real Delhi Metro lines** with 350+ stations
- Smart interchange detection (auto-detects line changes)
- Ticket types: Single / Return / Day Pass / 7-Day / Monthly
- Passenger counter (1–10)
- **Live fare calculator** with real-time updates
- Passenger categories with concessions:
  - Adult — full fare
  - Student — 20% off
  - Senior Citizen — 50% off
  - Differently Abled — 75% off
- Payment options: UPI / Card / Wallet / Net Banking
- Route visualiser showing all stops between stations
- Full form validation before ticket generation

### 🎟️ E-Ticket Modal
- Animated modal with generated e-ticket card
- Unique ticket ID (e.g. `TKT-M4X2BK9A`)
- Full journey details, passenger info, fare
- Procedurally generated barcode
- Print-to-PDF support

### 📋 My Tickets Page
- View all booked tickets in card layout
- Search by ticket ID, station, or name
- Filter by ticket type

### 🗺️ Route Map Page
- All 9 metro lines with colour coding
- Distance-based fare chart for all categories

### 🛠️ Admin Dashboard
- Live stats: Total Tickets, Revenue, Today's Bookings, Avg Fare
- Full bookings table
- Revenue breakdown by ticket type (bar chart)

---

## 💰 Fare Slabs (Delhi Metro Pricing)

| Distance | Adult | Student | Senior | Differently Abled |
|---|---|---|---|---|
| 1–2 stops | ₹10 | ₹8 | ₹5 | ₹3 |
| 3–5 stops | ₹20 | ₹16 | ₹10 | ₹5 |
| 6–12 stops | ₹30 | ₹24 | ₹15 | ₹8 |
| 13–21 stops | ₹40 | ₹32 | ₹20 | ₹10 |
| 22–32 stops | ₹50 | ₹40 | ₹25 | ₹13 |
| 33+ stops | ₹60 | ₹48 | ₹30 | ₹15 |

Multipliers: Return ×1.8 · Day Pass ×4.5 · 7-Day ×20 · Monthly ×75

---

## 🚀 How to Run

1. Download all 3 files into the same folder
2. Open `index.html` in any modern browser
3. No build step, no server, no npm — just open and use!

---

## 🎨 Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox) |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts (Syne + DM Sans) |
| Design | Dark theme, ServiceNow-inspired UI |

---

## 🔌 ServiceNow Integration Notes

To convert this into an actual ServiceNow implementation:

1. **Catalog Item** — Create a Service Catalog item with variable sets matching the form fields (Journey, Passenger, Payment)
2. **Service Portal Widget** — Wrap this HTML/CSS/JS as a Widget with AngularJS `$scope` bindings
3. **Business Rule** — On `sc_req_item` insert: generate ticket number, send email via `gs.sendEmail()`
4. **Flow Designer** — Build approval + notification flow triggered on catalog request
5. **Custom Table** — Create `u_metro_tickets` table to store ticket records
6. **REST API** — Integrate with real fare APIs (DMRC Open Data) for live pricing

---

## 📸 Pages Overview

| Page | Route |
|---|---|
| Book Ticket | Default (landing) |
| My Tickets | Click "My Tickets" in nav |
| Route Map | Click "Route Map" in nav |
| Admin Panel | Click "Admin" in nav |

---

*Built as a frontend project demonstrating a ServiceNow Metro Ticketing Catalog System.*
