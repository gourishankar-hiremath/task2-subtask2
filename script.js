const DEFAULT = {
  lat: 12.9716,
  lng: 77.5946,
  radiusKm: 9
};

const MIN_RADIUS = 8;
const MAX_RADIUS = 10;

let state = { ...DEFAULT };
let map;
let marker;
let circle;
let tileLayer;
let schematicMode = false;

const latInput = document.getElementById("lat");
const lngInput = document.getElementById("lng");
const radiusInput = document.getElementById("radius");
const radiusValue = document.getElementById("radiusValue");
const message = document.getElementById("message");
const mapElement = document.getElementById("map");
const mapNote = document.getElementById("mapNote");
const centreForm = document.getElementById("centreForm");
const resetButton = document.getElementById("resetButton");

function showMessage(text, isSuccess = false) {
  message.textContent = text;
  message.classList.toggle("success", isSuccess);
}

function validCoordinates(lat, lng) {
  return Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 && lat <= 90 &&
    lng >= -180 && lng <= 180;
}

function renderControls() {
  latInput.value = state.lat.toFixed(4);
  lngInput.value = state.lng.toFixed(4);
  radiusInput.value = String(state.radiusKm);
  radiusValue.textContent = `${state.radiusKm} km`;
}

function renderMap() {
  if (!map || !marker || !circle) return;

  const centre = [state.lat, state.lng];
  marker.setLatLng(centre);
  circle.setLatLng(centre);
  circle.setRadius(state.radiusKm * 1000);

  // Fit the selected radius in view, with a little visual padding.
  map.fitBounds(circle.getBounds(), { padding: [24, 24] });
}

function setCentre(lat, lng) {
  if (!validCoordinates(lat, lng)) {
    showMessage("Please enter a valid latitude (-90 to 90) and longitude (-180 to 180).");
    return false;
  }

  state.lat = lat;
  state.lng = lng;
  renderControls();
  renderMap();
  showMessage("Sample centre updated.", true);
  return true;
}

function setRadius(value) {
  const radius = Number(value);

  if (!Number.isFinite(radius) || radius < MIN_RADIUS || radius > MAX_RADIUS) {
    showMessage("Radius must be between 8 and 10 km.");
    return;
  }

  state.radiusKm = radius;
  radiusValue.textContent = `${radius} km`;
  renderMap();
  showMessage("");
}

function switchToSchematicMap() {
  if (schematicMode) return;
  schematicMode = true;

  if (map) {
    map.remove();
    map = null;
    marker = null;
    circle = null;
  }

  mapElement.classList.add("schematic");
  mapElement.innerHTML = `
    <div class="schematic-message">
      <strong>Schematic map (simulated)</strong><br>
      Not real-world coverage.<br>
      Centre: ${state.lat.toFixed(4)}, ${state.lng.toFixed(4)}<br>
      Radius: ${state.radiusKm} km
    </div>
  `;

  mapNote.textContent = "Offline fallback is active. The schematic is illustrative and does not represent real-world coverage.";
}

function initMap() {
  if (!window.L) {
    switchToSchematicMap();
    return;
  }

  map = L.map("map").setView([state.lat, state.lng], 11);

  tileLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  });

  tileLayer.on("tileerror", switchToSchematicMap);
  tileLayer.addTo(map);

  marker = L.marker([state.lat, state.lng], { draggable: true })
    .bindTooltip("Sample Centre (Simulated)")
    .addTo(map);

  circle = L.circle([state.lat, state.lng], {
    radius: state.radiusKm * 1000,
    color: "#3157a4",
    weight: 2,
    fillColor: "#5d83cc",
    fillOpacity: 0.16
  }).addTo(map);

  map.on("click", (event) => {
    if (!schematicMode) {
      setCentre(event.latlng.lat, event.latlng.lng);
    }
  });

  marker.on("dragend", () => {
    const point = marker.getLatLng();
    setCentre(point.lat, point.lng);
  });

  renderMap();
}

centreForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const lat = Number.parseFloat(latInput.value);
  const lng = Number.parseFloat(lngInput.value);

  setCentre(lat, lng);
});

radiusInput.addEventListener("input", () => {
  setRadius(radiusInput.value);
});

resetButton.addEventListener("click", () => {
  state = { ...DEFAULT };
  renderControls();

  if (schematicMode) {
    switchToSchematicMap();
  } else {
    renderMap();
  }

  showMessage("Default simulated centre and 9 km radius restored.", true);
});

renderControls();
initMap();
