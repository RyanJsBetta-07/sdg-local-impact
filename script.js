// Dry Taps, Full Tankers: loads data.json, then search, filter, sort, summary, favourites and form.

const FAV_KEY = "waterFavourites";
const USER_KEY = "waterUserRecords";
const state = { records: [], favourites: [] };

const $ = (id) => document.getElementById(id);
const els = {
  search: $("search"),
  size: $("sizeFilter"),
  sort: $("sortOrder"),
  summary: $("summary"),
  message: $("message"),
  cards: $("cards"),
  form: $("reportForm"),
};

// ---------- Storage ----------
const readStore = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (error) {
    return [];
  }
};
const writeStore = (key, value) => localStorage.setItem(key, JSON.stringify(value));

// Stops typed text from being read as HTML
const esc = (text) =>
  String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------- Search, filter, sort ----------
const getVisible = () => {
  const text = els.search.value.trim().toLowerCase();
  const size = els.size.value;
  const direction = els.sort.value === "low" ? 1 : -1;

  return state.records
    .filter(({ name, tankerLitres, surveyPeriod }) =>
      `${name} ${tankerLitres} ${surveyPeriod}`.toLowerCase().includes(text))
    .filter(({ tankerLitres }) => size === "all" || String(tankerLitres) === size)
    .sort((a, b) => (a.pricePerTanker - b.pricePerTanker) * direction);
};

// ---------- Summary (reduce) ----------
const summarise = (list) =>
  list.reduce(
    (totals, { pricePerTanker, enoughWater, daysPerWeek }) => ({
      price: totals.price + pricePerTanker,
      notEnough: totals.notEnough + (enoughWater ? 0 : 1),
      noTap: totals.noTap + (daysPerWeek === 0 ? 1 : 0),
    }),
    { price: 0, notEnough: 0, noTap: 0 }
  );

const renderSummary = (list) => {
  if (list.length === 0) {
    els.summary.textContent = "No houses to summarise.";
    return;
  }
  const { price, notEnough, noTap } = summarise(list);
  const average = Math.round(price / list.length);
  els.summary.innerHTML = `
    <strong>${notEnough} of ${list.length}</strong> houses say their water is not enough.
    <strong>${noTap} of ${list.length}</strong> get no tap water at all.
    Average price of one tanker: <strong>Rs ${average.toLocaleString()}</strong>.`;
};

// ---------- Cards ----------
const cardHtml = ({ id, name, area, tankerLitres, pricePerTanker, daysPerWeek, hoursPerDay, enoughWater, surveyPeriod }) => {
  const saved = state.favourites.includes(id);
  return `
    <article class="card ${enoughWater ? "" : "short"}">
      <h3>${esc(name)}</h3>
      <p class="area">${esc(area)}</p>
      <dl>
        <dt>Tanker</dt><dd>${tankerLitres.toLocaleString()} litres</dd>
        <dt>Price</dt><dd>Rs ${pricePerTanker.toLocaleString()}</dd>
        <dt>Tap water</dt><dd>${daysPerWeek} days a week, ${hoursPerDay} hours a day</dd>
        <dt>Enough?</dt><dd>${enoughWater ? "Yes" : "No"}</dd>
        <dt>Surveyed</dt><dd>${esc(surveyPeriod)}</dd>
      </dl>
      <button type="button" class="fav" data-id="${id}" aria-pressed="${saved}">
        ${saved ? "Saved" : "Save this house"}
      </button>
    </article>`;
};

const render = () => {
  const list = getVisible();
  renderSummary(list);
  els.message.hidden = list.length > 0;
  if (list.length === 0) {
    els.message.textContent = "No house matches. Clear the search or choose All sizes.";
  }
  els.cards.innerHTML = list.map(cardHtml).join("");
};

const fillSizeOptions = () => {
  const current = els.size.value;
  const sizes = [...new Set(state.records.map(({ tankerLitres }) => tankerLitres))].sort((a, b) => a - b);
  els.size.innerHTML =
    `<option value="all">All sizes</option>` +
    sizes.map((s) => `<option value="${s}">${s.toLocaleString()} litres</option>`).join("");
  els.size.value = sizes.map(String).includes(current) ? current : "all";
};

// ---------- Favourites (event delegation: one listener on the container) ----------
const toggleFavourite = (id) => {
  state.favourites = state.favourites.includes(id)
    ? state.favourites.filter((fav) => fav !== id)
    : [...state.favourites, id];
  writeStore(FAV_KEY, state.favourites);
};

els.cards.addEventListener("click", (event) => {
  const button = event.target.closest(".fav");
  if (!button) return;
  toggleFavourite(Number(button.dataset.id));
  render();
});

// ---------- Form validation ----------
const rules = {
  name: (v) => (v.trim().length < 3 ? "Enter a label of at least 3 characters." : ""),
  litres: (v) => (!(Number(v) >= 1000 && Number(v) <= 20000) ? "Enter a size from 1000 to 20000 litres." : ""),
  price: (v) => (!(Number(v) > 0) ? "Enter a price above 0." : ""),
  days: (v) => (v === "" || !Number.isInteger(Number(v)) || Number(v) < 0 || Number(v) > 7 ? "Enter a whole number from 0 to 7." : ""),
  hours: (v) => (v === "" || Number(v) < 0 || Number(v) > 24 ? "Enter hours from 0 to 24." : ""),
  enough: (v) => (v === "" ? "Choose yes or no." : ""),
};

const validateForm = () =>
  Object.entries(rules).reduce((allValid, [field, check]) => {
    const input = $(field);
    const message = check(input.value);
    $(`err-${field}`).textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
    return allValid && !message;
  }, true);

els.form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateForm()) return;

  const record = {
    id: Date.now(),
    name: $("name").value.trim(),
    area: "Added by a visitor",
    waterSource: "tanker",
    tankerLitres: Number($("litres").value),
    pricePerTanker: Number($("price").value),
    daysPerWeek: Number($("days").value),
    hoursPerDay: Number($("hours").value),
    enoughWater: $("enough").value === "yes",
    surveyPeriod: new Date().toISOString().slice(0, 10),
  };

  writeStore(USER_KEY, [...readStore(USER_KEY), record]);
  state.records = [...state.records, record];
  els.form.reset();
  fillSizeOptions();
  render();
});

// ---------- Controls ----------
[els.search, els.size, els.sort].forEach((control) => control.addEventListener("input", render));

// ---------- Start ----------
const init = async () => {
  state.favourites = readStore(FAV_KEY);
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const surveyed = await response.json();
    state.records = [...surveyed, ...readStore(USER_KEY)];
    fillSizeOptions();
    render();
  } catch (error) {
    els.summary.textContent = "";
    els.message.hidden = false;
    els.message.textContent = "The survey data could not load. Check your connection and refresh the page.";
  }
};

init();
