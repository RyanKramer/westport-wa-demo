const SEASONS = {
  winter: {
    status: "Winter King Tides · Swell 7–9 ft @ 14s · Lighthouse Open Thu–Sun",
    badge: "OFF-SEASON SPOTLIGHT",
    title: "Where the Pacific Meets Point Chehalis.",
    lead: "Trade city drizzle for dramatic King Tides, steaming sourdough clam chowder, uncrowded winter swells at The Jetty, and cozy marina cottages. Westport is closer than you think—and unforgettable when you stay two nights.",
    tideWindow: "King Tide High +10.4 ft · 11:40 AM",
  },
  spring: {
    status: "Gray Whale Migration · Spring Razor Clam Tides · Lingcod Season Open",
    badge: "SHOULDER SEASON",
    title: "Whales Offshore, Razor Clams at Dawn.",
    lead: "Spring brings migrating gray whales past Half Moon Bay, crisp low-tide clam digs on Twin Harbors beaches, and the opening of the Westport Charterboat Association Fishing Derby.",
    tideWindow: "Clam Dig Low -1.6 ft · 06:45 AM",
  },
  summer: {
    status: "Charter Fleet Active · Clean Sand-Bottom Surf · Salmon & Tuna Runs",
    badge: "PEAK COASTAL SEASON",
    title: "Salt Air, Sand-Bottom Surf & Full Coolers.",
    lead: "Launch from one of the Pacific Northwest's largest marinas for salmon, halibut, and albacore tuna—or book a midweek stay to catch uncrowded morning waves at Westhaven State Park.",
    tideWindow: "Marina High +8.6 ft · 01:15 PM",
  },
  fall: {
    status: "Cranberry Harvest Festival · Autumn Groundswell · Midweek Lodging Specials",
    badge: "HARVEST & SURF SEASON",
    title: "Golden Swells & Crimson Cranberry Bogs.",
    lead: "Autumn delivers Westport's cleanest surf conditions, warm sunny coastal afternoons, local South Beach cranberry harvests, and quiet two-night escapes just 75 minutes from Olympia.",
    tideWindow: "Clean Swell High +9.1 ft · 12:20 PM",
  },
};

const ORIGINS = {
  olympia: { time: "1 hr 15 min", dist: "69 miles via US-12 W & SR-105", tip: "Quickest ocean escape from the South Sound—easy Thursday-night arrival for a 2-night midweek reset." },
  tacoma: { time: "1 hr 30 min", dist: "96 miles via I-5 S & US-12 W", tip: "Beat weekend traffic by departing mid-morning; stop by the Grays Harbor Lighthouse before check-in." },
  seatac: { time: "2 hr 15 min", dist: "118 miles via I-5 S & US-12 W", tip: "Ideal coastal add-on for fly-in visitors—direct highway route straight to the Westport Marina." },
  seattle: { time: "2 hr 30 min", dist: "130 miles via I-5 S & US-12 W", tip: "Leave Friday by 2 PM to catch sunset from the Westport Marina Observation Tower and dinner at Bennett's Fish Shack." },
  portland: { time: "3 hr 00 min", dist: "165 miles via I-5 N & US-12 W", tip: "Make it a 2-night coastal loop pairing Twin Harbors razor clamming, Cranberry Museum, and marina dining." },
  portangeles: { time: "3 hr 15 min", dist: "152 miles via US-101 S", tip: "A scenic Olympic Peninsula coastal drive ending with fresh local oysters and sunset over Half Moon Bay." },
};

const PLACES = [
  { id: "lighthouse", name: "Grays Harbor Lighthouse", cat: "culture", catLabel: "Landmarks & Culture", season: "Thu–Sun Year-Round", loc: "1020 W Ocean Ave", desc: "Standing 107 feet tall since 1898, Washington's tallest lighthouse rewards a 135-step climb with sweeping Grays Harbor and Pacific views." },
  { id: "jetty", name: "The Jetty at Westhaven State Park", cat: "surf", catLabel: "Surf & Beaches", season: "Year-Round Swell", loc: "South Jetty / Westhaven", desc: "Washington's premier sand-bottom surf break. Rent boards or take lessons at Steepwater Surf Shop or Bigfoot Surf." },
  { id: "marina", name: "Westport Marina & Observation Tower", cat: "marina", catLabel: "Marina & Fishing", season: "All Seasons", loc: "2201 Nyhus St N", desc: "One of the Pacific Northwest's largest working marinas. Book salmon, halibut, lingcod, albacore tuna, or Dungeness crab charters—and watch winter storms from the tower." },
  { id: "halfmoon", name: "Westport Light State Park & Half Moon Bay", cat: "surf", catLabel: "Surf & Beaches", season: "ADA Boardwalk", loc: "560-Acre Coastal Park", desc: "Stroll the 2.1-mile paved Dune Trail, spot harbor seals and gray whales, or reserve David's Chair for free all-terrain beach access." },
  { id: "museum", name: "Westport Maritime Museum", cat: "culture", catLabel: "Landmarks & Culture", season: "Wed–Sun", loc: "2201 Westhaven Dr", desc: "Housed in a historic U.S. Coast Guard station featuring whale skeletons, a giant Fresnel lens, and South Beach maritime history." },
  { id: "twinharbors", name: "Twin Harbors State Park", cat: "surf", catLabel: "Surf & Beaches", season: "Razor Clamming", loc: "SR-105 South", desc: "Expansive sandy shoreline famous for WDFW razor clam digs, grassy coastal dunes, forest trails, and overnight camping." },
  { id: "cranberry", name: "Cranberry Museum & South Beach Bogs", cat: "culture", catLabel: "Landmarks & Culture", season: "Oct Harvest Peak", loc: "Nearby Grayland", desc: "Discover Washington's coastal cranberry heritage, bog cultivation history, and local harvest goods just minutes south of Westport." },
  { id: "mermaid", name: "International Mermaid Museum", cat: "culture", catLabel: "Landmarks & Culture", season: "Year-Round", loc: "1 S Arbor Rd", desc: "Blends oceanography, marine ecology, and global maritime mythology—an engaging stop for families on rainy coastal afternoons." },
  { id: "bennetts", name: "Bennett's Fish Shack", cat: "food", catLabel: "Eat & Drink", season: "Local Classic", loc: "2581 Westhaven Dr", desc: "A downtown Westport favorite since 2010 serving crisp fish and chips, clam chowder in sourdough bowls, and fresh Dungeness crabcakes." },
  { id: "blackbeards", name: "Blackbeard's Brewing Company", cat: "food", catLabel: "Eat & Drink", season: "2 Locations", loc: "Ocean Ave & Marina", desc: "Pair local craft beer or coastal cranberry cider with stone-baked pizza on Ocean Avenue or harbor views at the Marina taproom." },
  { id: "merinos", name: "Merino's Seafood Market & Cannery", cat: "food", catLabel: "Eat & Drink", season: "Fresh Catch", loc: "301 E Harbor St", desc: "Westport seafood institution offering sustainably farmed local oysters, fresh Dungeness crab, and locally canned albacore tuna." },
  { id: "grannyhazels", name: "Granny Hazel's Candy & Gift Shop", cat: "food", catLabel: "Eat & Drink", season: "Est. 1962", loc: "2309 Westhaven Dr", desc: "Handcrafted fudge, saltwater taffy, and classic Westport coastal apparel right along the marina boardwalk." },
  { id: "marina-cottages", name: "Marina Cottages", cat: "stay", catLabel: "Stay Overnight", season: "Midweek Deals", loc: "Harbor Frontage", desc: "Rustic-chic cottages overlooking the bay and marina with kitchenettes, electric fireplaces, private porches, and outdoor fire pits." },
  { id: "south-bay-inn", name: "South Bay Inn", cat: "stay", catLabel: "Stay Overnight", season: "21 Rooms + Home", loc: "South Downtown", desc: "Beautifully renovated 1966-vintage coastal motel with kitchenettes, A/C, and a 3-bedroom vacation home for families or fishing groups." },
];

const PINS = {
  jetty: { id: "jetty", cat: "BEACON 01 · SURF & BEACHES", title: "The Jetty at Westhaven State Park", desc: "Washington's most consistent sand-bottom surf break. Protected by the South Jetty, with beginner-friendly waves, local lessons via Steepwater Surf Shop and Bigfoot Surf, and dramatic winter storm-watching.", drive: "4 min drive / 10 min bike", best: "Year-round (Fall–Winter peak swell)", access: "Paved parking & viewing overlooks" },
  marina: { id: "marina", cat: "BEACON 02 · MARINA & FISHING", title: "Westport Marina & Observation Tower", desc: "Hub of the South Beach charter fleet for salmon, halibut, lingcod, tuna, and crab. Climb the Observation Tower for 360-degree harbor views and safe winter storm-watching.", drive: "Center of Westport Harbor", best: "Mar–Oct Fishing · Jan Stormwatching", access: "Boardwalk, shops & dining steps away" },
  lighthouse: { id: "lighthouse", cat: "BEACON 03 · LANDMARKS & CULTURE", title: "Grays Harbor Lighthouse", desc: "Dedicated April 14, 1898, this 107-foot masonry beacon is the tallest lighthouse in Washington. Open Thu–Sun year-round with guided 135-step climbs.", drive: "6 min south of Marina", best: "Year-round Thu–Sun", access: "Museum grounds accessible; tower climb optional" },
  halfmoon: { id: "halfmoon", cat: "BEACON 04 · SURF & BEACHES", title: "Half Moon Bay & Dune Trail", desc: "Part of 560-acre Westport Light State Park. Features a 2.1-mile paved oceanfront Dune Trail, ADA concrete boardwalk, seal watching, and David's Chair track-chair reservations.", drive: "5 min from Marina", best: "All seasons (Whales Apr–May)", access: "ADA boardwalk & free David's Chair" },
  twinharbors: { id: "twinharbors", cat: "BEACON 05 · BEACHES & CLAMMING", title: "Twin Harbors State Park", desc: "Prime Washington razor clamming shoreline during WDFW open tides, backed by grassy dunes, coastal forest trails, and campgrounds.", drive: "8 min south on SR-105", best: "Fall–Spring Razor Clam Tides", access: "Drive-on beach access points nearby" },
  cranberry: { id: "cranberry", cat: "BEACON 06 · HERITAGE & HARVEST", title: "Cranberry Museum & South Beach Bogs", desc: "Explore the working bogs of Washington's Cranberry Coast, sample local harvest products, and plan an October Cranberry Harvest Festival overnight trip.", drive: "12 min south in Grayland", best: "October Harvest Festival", access: "Ground-level museum & gift shop" },
};

const EVENTS = [
  { month: "JANUARY", season: "offseason", title: "Storms & Seafood + King Tides", desc: "Celebrate Westport's commercial fishing fleet with local seafood passports, viewpoint stamps, and dramatic winter King Tide storm-watching.", tag: "Off-Season Overnight Driver" },
  { month: "MARCH – OCTOBER", season: "spring-summer", title: "Westport Charterboat Fishing Derby", desc: "Reel in salmon, lingcod, halibut, or tuna and enter daily cash-prize derbies running throughout the charter season.", tag: "Multi-Night Charter Stays" },
  { month: "APRIL – MAY", season: "offseason", title: "Gray Whale Migration & Razor Clams", desc: "Spot migrating gray whales from the Dune Trail and pair spring low-tide clam digs with midweek lodging rates.", tag: "Midweek Shoulder Escape" },
  { month: "JUNE", season: "spring-summer", title: "Rusty Scupper's Pirate Daze", desc: "Annual marina celebration with live coastal music, pirate costume contests, family parades, and local food vendors.", tag: "Family Weekend Classic" },
  { month: "JULY", season: "spring-summer", title: "Windriders Kite Festival & 4th of July", desc: "Fireworks over the Westport Marina plus vibrant kite displays and demos along South Beach and Grayland.", tag: "Peak Summer Highlight" },
  { month: "AUGUST – SEPTEMBER", season: "spring-summer", title: "Westport Seafood Festival & Surf Classic", desc: "Fresh local oysters, Dungeness crab, artisan vendors, and Pacific Northwest surfers competing at The Jetty.", tag: "Signature Coastal Event" },
  { month: "OCTOBER", season: "fall-winter", title: "Cranberry Harvest Festival", desc: "Celebrate the South Beach cranberry harvest with bog tours, coastal cuisine, and crisp autumn beach walks.", tag: "Fall Shoulder Driver" },
  { month: "DECEMBER", season: "fall-winter", title: "Holiday Lights at the Marina & NYE", desc: "Garland-and-light-festooned boats, holiday bazaars, and a New Year's Eve fireworks display over the harbor.", tag: "Off-Season Holiday Getaway" },
];

let tripIds = ["lighthouse", "marina-cottages"];
let currentCat = "all";
let currentSearch = "";
let currentEventFilter = "all";
let currentPin = "jetty";
let tripMode = "weekend";

function renderPlaces() {
  const grid = document.getElementById("places-grid");
  const q = currentSearch.trim().toLowerCase();
  const filtered = PLACES.filter((p) => {
    const matchCat = currentCat === "all" || p.cat === currentCat;
    const matchQ = !q || (p.name + " " + p.desc + " " + p.catLabel + " " + p.loc).toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (!filtered.length) {
    grid.innerHTML = '<p style="grid-column:1/-1;color:#435968;font-weight:600;">No spots matched your search. Try "lighthouse", "surf", "oysters", or "cottages".</p>';
    return;
  }

  grid.innerHTML = filtered.map((p) => {
    const saved = tripIds.includes(p.id);
    return `
      <article class="place-card">
        <div>
          <div class="place-top">
            <span class="cat-tag">${p.catLabel}</span>
            <span class="season-mini">${p.season}</span>
          </div>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
        </div>
        <div class="place-foot">
          <span class="place-loc">${p.loc}</span>
          <button type="button" class="btn ${saved ? "btn-ghost" : "btn-kelp"} btn-sm toggle-trip-btn" data-id="${p.id}">
            ${saved ? "In Trip ✓" : "+ Add to Trip"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function renderEvents() {
  const grid = document.getElementById("events-grid");
  const list = EVENTS.filter((e) => {
    if (currentEventFilter === "all") return true;
    if (currentEventFilter === "offseason") return e.season === "offseason" || e.season === "fall-winter";
    return e.season === currentEventFilter;
  });
  grid.innerHTML = list.map((e) => `
    <article class="event-card">
      <div>
        <span class="event-month">${e.month}</span>
        <h3>${e.title}</h3>
        <p>${e.desc}</p>
      </div>
      <span class="event-badge">${e.tag}</span>
    </article>
  `).join("");
}

function renderTrip() {
  document.getElementById("trip-count").textContent = String(tripIds.length);
  const list = document.getElementById("trip-list");
  const summary = document.getElementById("trip-summary");
  if (!tripIds.length) {
    list.innerHTML = '<p style="color:#435968;font-size:0.9rem;">Your coastal itinerary is empty. Add spots from the directory or harbor map to build your Westport stay.</p>';
    summary.textContent = "0 stops saved · Add places or lodging to start planning.";
    return;
  }
  const items = tripIds.map((id) => PLACES.find((p) => p.id === id)).filter(Boolean);
  list.innerHTML = items.map((p) => `
    <div class="trip-item">
      <div>
        <strong>${p.name}</strong>
        <span>${p.catLabel} · ${p.loc}</span>
      </div>
      <button type="button" class="remove-btn" data-remove="${p.id}">Remove</button>
    </div>
  `).join("");
  const modeNote = tripMode === "midweek"
    ? "Midweek Sun–Thu itinerary · Lower lodging rates & uncrowded beaches."
    : "2-Night Weekend itinerary · Arrive Friday afternoon, depart Sunday.";
  summary.textContent = `${items.length} stop${items.length === 1 ? "" : "s"} saved · ${modeNote}`;
}

function toggleTrip(id) {
  if (tripIds.includes(id)) {
    tripIds = tripIds.filter((x) => x !== id);
  } else {
    tripIds = [...tripIds, id];
  }
  renderPlaces();
  renderTrip();
}

function selectPin(key) {
  const pin = PINS[key];
  if (!pin) return;
  currentPin = key;
  document.querySelectorAll(".map-pin").forEach((el) => {
    const active = el.dataset.pin === key;
    el.classList.toggle("active", active);
    const c = el.querySelector("circle");
    if (c) c.setAttribute("fill", active ? "#E8913A" : "#6FE3D5");
  });
  document.getElementById("pin-cat").textContent = pin.cat;
  document.getElementById("pin-title").textContent = pin.title;
  document.getElementById("pin-desc").textContent = pin.desc;
  document.getElementById("pin-drive").textContent = pin.drive;
  document.getElementById("pin-best").textContent = pin.best;
  document.getElementById("pin-access").textContent = pin.access;
}

// Season switcher
document.querySelectorAll(".season-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.season;
    const s = SEASONS[key];
    if (!s) return;
    document.querySelectorAll(".season-pill").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    document.getElementById("telemetry-status").textContent = s.status;
    document.getElementById("season-badge").textContent = s.badge;
    document.getElementById("hero-title").textContent = s.title;
    document.getElementById("hero-lead").textContent = s.lead;
    document.getElementById("tide-window").textContent = s.tideWindow;
  });
});

// Origin drive calculator
document.getElementById("origin-select").addEventListener("change", (e) => {
  const info = ORIGINS[e.target.value];
  if (!info) return;
  document.getElementById("drive-time").textContent = info.time;
  document.getElementById("drive-dist").textContent = info.dist;
  document.getElementById("drive-tip").textContent = info.tip;
});

// Directory filters
document.querySelectorAll(".filter-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentCat = btn.dataset.cat;
    document.querySelectorAll(".filter-pill").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    renderPlaces();
  });
});

document.getElementById("place-search").addEventListener("input", (e) => {
  currentSearch = e.target.value;
  renderPlaces();
});

document.getElementById("places-grid").addEventListener("click", (e) => {
  const btn = e.target.closest(".toggle-trip-btn");
  if (btn) toggleTrip(btn.dataset.id);
});

document.querySelectorAll(".add-lodging-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!tripIds.includes(btn.dataset.id)) toggleTrip(btn.dataset.id);
    openDrawer();
  });
});

// Map pins
document.querySelectorAll(".map-pin").forEach((pinEl) => {
  pinEl.addEventListener("click", () => selectPin(pinEl.dataset.pin));
  pinEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectPin(pinEl.dataset.pin);
    }
  });
});

document.getElementById("pin-add-btn").addEventListener("click", () => {
  const id = PINS[currentPin]?.id;
  if (id && !tripIds.includes(id)) toggleTrip(id);
  openDrawer();
});

// Events tabs
document.querySelectorAll(".event-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    currentEventFilter = tab.dataset.ev;
    document.querySelectorAll(".event-tab").forEach((t) => {
      const on = t === tab;
      t.classList.toggle("active", on);
      t.setAttribute("aria-pressed", String(on));
    });
    renderEvents();
  });
});

// Drawer controls
const drawer = document.getElementById("trip-drawer");
const tripBackdrop = document.getElementById("trip-backdrop");
const openDrawerBtn = document.getElementById("open-trip-drawer");

function openDrawer() {
  drawer.hidden = false;
  tripBackdrop.hidden = false;
  openDrawerBtn.setAttribute("aria-expanded", "true");
  document.getElementById("close-trip-drawer").focus();
}
function closeDrawer() {
  drawer.hidden = true;
  tripBackdrop.hidden = true;
  openDrawerBtn.setAttribute("aria-expanded", "false");
}

openDrawerBtn.addEventListener("click", openDrawer);
document.getElementById("close-trip-drawer").addEventListener("click", closeDrawer);
tripBackdrop.addEventListener("click", closeDrawer);

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    tripMode = btn.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    renderTrip();
  });
});

document.getElementById("trip-list").addEventListener("click", (e) => {
  const btn = e.target.closest(".remove-btn");
  if (btn) toggleTrip(btn.dataset.remove);
});

document.getElementById("clear-trip-btn").addEventListener("click", () => {
  tripIds = [];
  renderPlaces();
  renderTrip();
});

document.getElementById("copy-trip-btn").addEventListener("click", () => {
  const items = tripIds.map((id) => PLACES.find((p) => p.id === id)).filter(Boolean);
  const text = "Experience Westport Itinerary (" + tripMode + "):\n" + items.map((p, i) => `${i + 1}. ${p.name} (${p.loc})`).join("\n");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  document.getElementById("copy-feedback").textContent = "Itinerary copied to clipboard!";
  setTimeout(() => { document.getElementById("copy-feedback").textContent = ""; }, 2500);
});

// Modal controls
const modal = document.getElementById("submit-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
function openModal() {
  modal.hidden = false;
  modalBackdrop.hidden = false;
  document.getElementById("sub-name").focus();
}
function closeModal() {
  modal.hidden = true;
  modalBackdrop.hidden = true;
}
document.getElementById("open-submit-modal").addEventListener("click", openModal);
document.getElementById("close-submit-modal").addEventListener("click", closeModal);
document.getElementById("cancel-submit-modal").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

document.getElementById("partner-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("sub-title").value.trim();
  document.getElementById("form-status").textContent = `Thank you! "${title}" has been queued for the Experience Westport editorial calendar review.`;
  e.target.reset();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDrawer();
    closeModal();
  }
});

// Initial render
renderPlaces();
renderEvents();
renderTrip();
selectPin("jetty");

/* Mobile polish: Menu drawer for primary navigation */
(function () {
  var btn = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  if (!btn || !nav) return;
  function setOpen(open) {
    btn.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }
  btn.addEventListener("click", function () { setOpen(btn.getAttribute("aria-expanded") !== "true"); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { setOpen(false); btn.focus(); }
  });
  var mq = window.matchMedia("(min-width: 1025px)");
  var onChange = function () { if (mq.matches) setOpen(false); };
  if (mq.addEventListener) mq.addEventListener("change", onChange); else if (mq.addListener) mq.addListener(onChange);
})();

/* Mobile polish: Trip Planner reachable from the Menu drawer on compact phones */
(function () {
  var proxy = document.getElementById("navTripProxy");
  var trip = document.getElementById("open-trip-drawer");
  var nav = document.getElementById("mainNav");
  var btn = document.getElementById("menuToggle");
  if (!proxy || !trip) return;
  proxy.addEventListener("click", function () {
    if (nav) nav.classList.remove("is-open");
    if (btn) btn.setAttribute("aria-expanded", "false");
    trip.click();
  });
  var src = document.getElementById("trip-count");
  var dst = document.getElementById("nav-trip-count");
  if (src && dst && window.MutationObserver) {
    var sync = function () { dst.textContent = src.textContent; };
    sync();
    new MutationObserver(sync).observe(src, { childList: true, characterData: true, subtree: true });
  }
})();


// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
