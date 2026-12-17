/* ========================================
1. INITIALIZE THE MAP
======================================== */

// Create the Leaflet map
const map = L.map("mymap");

// Set OpenStreetMap as the tile layer
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

/* ========================================
2. PINNED LOCATIONS
======================================== */

// Store all locations in an array
const locations = [
  {
    id: "1",
    name: "Northern Bukidnon State College",
    description: "Educational institution in Manolo Fortich, Bukidnon.",
    lat: 8.3601644,
    lng: 124.8683384,
    zoom: 18,
    type: "school",
  },

  {
    id: "2",
    name: "Jollibee Manolo Fortich",
    description: "Jollibee branch in Manolo Fortich, Bukidnon.",
    lat: 8.3674375,
    lng: 124.8654375,
    zoom: 18,
    type: "restaurant",
  },

  {
    id: "3",
    name: "Our Lady of Immaculate Conception Parish Church",
    description: "Roman Catholic church..",
    lat: 8.368593888447721,
    lng: 124.86579096119075,
    zoom: 18,
    type: "church",
  },

  {
    id: "4",
    name: "Libona Municipal Hall",
    description:
      "Libona Municipal Hall is the seat of government of Libona, Bukidnon, Philippines.",
    lat: 8.332994394141394,
    lng: 124.74849523734093,
    zoom: 18,
    type: "Hall",
  },

  {
    id: "5",
    name: "Home area (approximate)",
    description:
      "Approximate Poblacion, Libona area only. This marker is not an exact home address.",
    lat: 8.3349,
    lng: 124.7469,
    zoom: 18,
    type: "House",
  },

  {
    id: "6",
    name: "Libona Family Park",
    description:
      "Libona Family Park is a recreational area in Libona, Bukidnon, Philippines.",
    lat: 8.334164332110358,
    lng: 124.74229895435344,
    zoom: 18,
    type: "Park",
  },

  {
    id: "7",
    name: "Cowboys Camp",
    description:
      "Cowboys Camp is a recreational area in Libona, Bukidnon, Philippines.",
    lat: 8.349178306276306,
    lng: 124.71225815476511,
    zoom: 18,
    type: "Camping area",
  },

  {
    id: "8",
    name: "Camp Phillips Bukidnon",
    description:
      "Camp Phillips is a historic, self-contained company town and residential community in Manolo Fortich, Bukidnon (around Barangay Agusan Canyon / Laturan) that serves as the plantation headquarters for Del Monte Philippines, Inc. and sits amid vast pineapple fields...",
    lat: 8.330371700511744,
    lng: 124.81415767449919,
    zoom: 18,
    type: "Camp Phillips",
  },

  {
    id: "9",
    name: "Bukid CoffeeHaus and Breakfast Bar.",
    description:
      "Bukid CoffeeHaus and Breakfast Bar is a local coffee shop and breakfast restaurant in Libona, Bukidnon, Philippines.",
    lat: 8.327099393680925,
    lng: 124.71586710857957,
    zoom: 18,
    type: "Restaurant",
  },

  {
    id: "10",
    name: "Richard's Place.",
    description:
      "Richard's Place is a Relaxing place mini resort located in Libona, Bukidnon, Philippines.",
    lat: 8.365537175793557,
    lng: 124.72375501015607,
    zoom: 18,
    type: "Resort",
  },
];

/* ========================================
3. CUSTOM MARKER ICONS
======================================== */

// NBSC marker icon
const nbscIcon = L.divIcon({
  className: "",
  html: '<div class="nbsc-marker"></div>',
  iconSize: [25, 25],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

// Jollibee marker icon
const jollibeeIcon = L.divIcon({
  className: "",
  html: '<div class="jollibee-marker"></div>',
  iconSize: [25, 25],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

// Church marker icon
const churchIcon = L.divIcon({
  className: "",
  html: '<div class="church-marker"></div>',
  iconSize: [25, 25],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

// Libona Municipal Hall marker icon
const libonaIcon = L.divIcon({
  className: "",
  html: '<div class="libona-marker"></div>',
  iconSize: [25, 25],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

// House marker icon
const houseIcon = L.divIcon({
  className: "",
  html: '<div class="house-marker"></div>',
  iconSize: [25, 25],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

// Park marker icon
const parkIcon = L.divIcon({
  className: "",
  html: '<div class="park-marker"></div>',
  iconSize: [25, 25],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

// Camping area marker icon
const campIcon = L.divIcon({
  className: "",
  html: '<div class="camp-marker"></div>',
  iconSize: [25, 25],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

// Camp Phillips marker icon
const phillipsIcon = L.divIcon({
  className: "",
  html: '<div class="phillips-marker"></div>',
  iconSize: [25, 25],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

// CoffeeHaus marker icon
const coffeeIcon = L.divIcon({
  className: "",
  html: '<div class="coffee-marker"></div>',
  iconSize: [25, 25],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

// Resort marker icon
const resortIcon = L.divIcon({
  className: "",
  html: '<div class="resort-marker"></div>',
  iconSize: [25, 25],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

/* ========================================
4. CREATE MAP MARKERS
======================================== */

// Store marker references
const markers = [];

// Get the dropdown element
const locationDropdown = document.getElementById("locationDropdown");

// Create a marker for every location
locations.forEach(function (location) {
  // Select the appropriate marker icon
  let selectedIcon;

  if (location.type === "school") {
    selectedIcon = nbscIcon;
  } else if (location.type === "restaurant") {
    selectedIcon = jollibeeIcon;
  } else if (location.type === "church") {
    selectedIcon = churchIcon;
  } else if (location.type === "Hall") {
    selectedIcon = libonaIcon;
  } else if (location.type === "House") {
    selectedIcon = houseIcon;
  } else if (location.type === "Park") {
    selectedIcon = parkIcon;
  } else if (location.type === "Camping area") {
    selectedIcon = campIcon;
  } else if (location.type === "Camp Phillips") {
    selectedIcon = phillipsIcon;
  } else if (location.type === "Restaurant") {
    selectedIcon = coffeeIcon;
  } else if (location.type === "Resort") {
    selectedIcon = resortIcon;
  } else {
    selectedIcon = nbscIcon;
  }

  // Create marker
  const marker = L.marker([location.lat, location.lng], {
    icon: selectedIcon,
  }).addTo(map);

  // Create popup content
  const popupContent = `
        <div>
            <div class="popup-title">
                ${location.name}
            </div>

            <p>${location.description}</p>

            <small>
                Latitude: ${location.lat}<br>
                Longitude: ${location.lng}
            </small>
        </div>
    `;

  // Attach popup to marker
  marker.bindPopup(popupContent);

  // Save marker and location information
  markers.push({
    marker: marker,
    location: location,
  });

  // Add location to dropdown
  const option = document.createElement("option");

  option.value = location.id;
  option.textContent = location.name;

  locationDropdown.appendChild(option);
});

/* ========================================
5. DISPLAY ALL LOCATIONS
======================================== */

// Get all marker coordinates
const locationBounds = L.latLngBounds(
  locations.map(function (location) {
    return [location.lat, location.lng];
  }),
);

// Automatically adjust map to show all markers
map.fitBounds(locationBounds, {
  padding: [60, 60],
  maxZoom: 15,
});

/* ========================================
6. FUNCTION TO FIND A LOCATION
======================================== */

function findLocation(locationId) {
  // Find selected location
  const selected = markers.find(function (item) {
    return item.location.id === locationId;
  });

  // Stop if location does not exist
  if (!selected) {
    return;
  }

  // Get selected location coordinates
  const lat = selected.location.lat;
  const lng = selected.location.lng;
  const zoom = selected.location.zoom;

  // Move map to the selected location
  map.flyTo([lat, lng], zoom, {
    animate: true,
    duration: 1.5,
  });

  // Open the selected marker popup
  selected.marker.openPopup();
}

/* ========================================
7. LOCATION DROPDOWN
======================================== */

// Detect dropdown selection
locationDropdown.addEventListener("change", function () {
  const locationId = this.value;

  // Find and display selected location
  if (locationId !== "") {
    findLocation(locationId);
  }
});

/* ========================================
8. SEARCH PINNED LOCATIONS
======================================== */

// Get search elements
const searchInput = document.getElementById("locationSearch");

const searchResults = document.getElementById("searchResults");

const clearSearch = document.getElementById("clearSearch");

// Search when the user types
searchInput.addEventListener("input", function () {
  // Get search keyword
  const searchText = this.value.toLowerCase().trim();

  // Clear previous results
  searchResults.innerHTML = "";

  // Hide results if input is empty
  if (searchText === "") {
    searchResults.style.display = "none";
    return;
  }

  // Search location names and descriptions
  const filteredLocations = markers.filter(function (item) {
    const name = item.location.name.toLowerCase();

    const description = item.location.description.toLowerCase();

    return name.includes(searchText) || description.includes(searchText);
  });

  // Display message if no location is found
  if (filteredLocations.length === 0) {
    const noResult = document.createElement("div");

    noResult.className = "no-results";
    noResult.textContent = "No pinned location found.";

    searchResults.appendChild(noResult);

    searchResults.style.display = "block";

    return;
  }

  // Display matching locations
  filteredLocations.forEach(function (item) {
    const result = document.createElement("div");

    result.className = "search-result-item";
    result.textContent = item.location.name;

    // Select a search result
    result.addEventListener("click", function () {
      // Zoom to selected location
      findLocation(item.location.id);

      // Update dropdown selection
      locationDropdown.value = item.location.id;

      // Display selected location in search bar
      searchInput.value = item.location.name;

      // Hide search results
      searchResults.style.display = "none";
    });

    searchResults.appendChild(result);
  });

  // Show search results
  searchResults.style.display = "block";
});

/* ========================================
9. CLEAR SEARCH
======================================== */

clearSearch.addEventListener("click", function () {
  // Clear search field
  searchInput.value = "";

  // Hide search results
  searchResults.style.display = "none";

  // Remove previous search results
  searchResults.innerHTML = "";

  // Return focus to search field
  searchInput.focus();
});

/* ========================================
10. HIDE SEARCH RESULTS
======================================== */

// Hide results when clicking outside search area
document.addEventListener("click", function (event) {
  if (!event.target.closest(".search-container")) {
    searchResults.style.display = "none";
  }
});

/* ========================================
11. ZOOM OUT BUTTON
======================================== */

const zoomOutBtn = document.getElementById("zoomOutBtn");

zoomOutBtn.addEventListener("click", function () {
  // Zoom out one level
  map.zoomOut();
});

/* ========================================
12. SHOW ALL LOCATIONS BUTTON
======================================== */

const showAllBtn = document.getElementById("showAllBtn");

showAllBtn.addEventListener("click", function () {
  // Display all pinned locations
  map.fitBounds(locationBounds, {
    padding: [60, 60],
    maxZoom: 15,
  });

  // Reset dropdown
  locationDropdown.value = "";

  // Clear search
  searchInput.value = "";
  searchResults.innerHTML = "";
  searchResults.style.display = "none";
});

/* ========================================
13. RESPONSIVE MAP
======================================== */

// Refresh map dimensions after page loads
window.addEventListener("load", function () {
  map.invalidateSize();
});

// Refresh map dimensions when window resizes
window.addEventListener("resize", function () {
  map.invalidateSize();
});