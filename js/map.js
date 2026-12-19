/* Leaflet map for contact.html (11 markers). Coordinates are APPROXIMATE.
   To fix one: right-click the real spot in Google Maps, click the
   coordinates to copy them, and paste lat/lng here. */
const places = [
  {name:"My Home",                  icon:"🏠", lat:8.3705, lng:124.8560, note:"This is where I live."},
  {name:"NBSC (Northern Bukidnon State College)", icon:"🎓", lat:8.3667, lng:124.8583, note:"My school."},
  {name:"Jollibee",                 icon:"🍗", lat:8.3702, lng:124.8650, note:"Favorite fast food."},
  {name:"Church",                   icon:"⛪", lat:8.3690, lng:124.8645, note:"Where we attend Mass / worship."},
  {name:"Police Station",           icon:"🚓", lat:8.3712, lng:124.8660, note:"Municipal Police Station."},
  {name:"Fire Station",             icon:"🚒", lat:8.3675, lng:124.8670, note:"Bureau of Fire Protection."},
  {name:"Municipal Hall",           icon:"🏛️", lat:8.3695, lng:124.8655, note:"Local government office."},
  {name:"Public Market",            icon:"🛒", lat:8.3680, lng:124.8635, note:"Fresh goods and groceries."},
  {name:"Hospital / Health Center", icon:"🏥", lat:8.3725, lng:124.8625, note:"Medical services."},
  {name:"Gas Station",              icon:"⛽", lat:8.3660, lng:124.8620, note:"Fuel stop."},
  {name:"Town Plaza / Park",        icon:"🌳", lat:8.3698, lng:124.8640, note:"Where people hang out."}
];

const map = L.map("map");
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

const list = document.getElementById("placeList");
const bounds = [];

places.forEach(p => {
  const icon = L.divIcon({
    className: "",
    html: `<div class="pin">${p.icon}</div>`,
    iconSize: [36, 36], iconAnchor: [18, 18], popupAnchor: [0, -16]
  });
  const marker = L.marker([p.lat, p.lng], {icon}).addTo(map)
    .bindPopup(`<b>${p.icon} ${p.name}</b><br>${p.note}`);
  bounds.push([p.lat, p.lng]);

  const btn = document.createElement("button");
  btn.innerHTML = `<span class="e">${p.icon}</span> ${p.name}`;
  btn.onclick = () => {
    document.getElementById("map").scrollIntoView({behavior:"smooth", block:"center"});
    map.flyTo([p.lat, p.lng], 17);
    marker.openPopup();
  };
  list.appendChild(btn);
});

map.fitBounds(bounds, {padding: [40, 40]});