
function showPage(pageName) {

  document.getElementById("page-today").classList.add("hidden");
  document.getElementById("page-launches").classList.add("hidden");
  document.getElementById("page-planets").classList.add("hidden");



  document.getElementById("btn-today").classList.remove("active");
  document.getElementById("btn-launches").classList.remove("active");
  document.getElementById("btn-planets").classList.remove("active");

  if (pageName === "today") {
    document.getElementById("page-today").classList.remove("hidden");
    document.getElementById("btn-today").classList.add("active");
  }

  if (pageName === "launches") {
    document.getElementById("page-launches").classList.remove("hidden");
    document.getElementById("btn-launches").classList.add("active");
    loadLaunches();
  }

  if (pageName === "planets") {
    document.getElementById("page-planets").classList.remove("hidden");
    document.getElementById("btn-planets").classList.add("active");
    buildPlanetsPage();
  }
}



var NASA_KEY = "DEMO_KEY";

function loadToday() {
  var today = new Date().toISOString().split("T")[0];
  document.getElementById("apod-date").value = today;
  loadApod();
}

function loadApod() {
  var selectedDate = document.getElementById("apod-date").value;

  var url = "https://api.nasa.gov/planetary/apod?api_key=" + NASA_KEY;
  if (selectedDate !== "") {
    url = url + "&date=" + selectedDate;
  }

  document.getElementById("apod-loading-text").style.display = "block";
  document.getElementById("apod-img").style.display = "none";

  fetch(url)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {

      document.getElementById("apod-loading-text").style.display = "none";

      if (data.media_type === "image") {
        document.getElementById("apod-img").src = data.url;
        document.getElementById("apod-img").style.display = "block";
        document.getElementById("detail-media").innerText = "Image";
      } else {
        document.getElementById("apod-loading-text").innerText = "📹 This day has a video, click full resolution to watch.";
        document.getElementById("apod-loading-text").style.display = "block";
        document.getElementById("detail-media").innerText = "Video";
      }

      if (data.hdurl) {
        document.getElementById("apod-full-link").href = data.hdurl;
      } else {
        document.getElementById("apod-full-link").href = data.url;
      }

      document.getElementById("apod-subtitle").innerText = "Astronomy Picture of the Day - " + data.title;
      document.getElementById("apod-title").innerText = data.title;
      document.getElementById("apod-date-text").innerText = "📅 " + data.date;
      document.getElementById("apod-desc").innerText = data.explanation;
      document.getElementById("detail-date").innerText = data.date;

    })
    .catch(function (err) {
      console.log("Error:", err);
      document.getElementById("apod-loading-text").innerText = "⚠️ Could not load image. Try again later.";
    });
}

loadToday();



var launchesLoaded = false;

function loadLaunches() {

  if (launchesLoaded === true) {
    return;
  }
  launchesLoaded = true;

  var url = "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=9";

  fetch(url)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      var launches = data.results;

      fillFeaturedLaunch(launches[0]);

      for (var i = 0; i < launches.length; i++) {
        fillLaunchCard(i, launches[i]);
      }
    })
    .catch(function (err) {
      console.log("Error loading launches:", err);
    });
}

function fillFeaturedLaunch(launch) {
  var dateObj = new Date(launch.net);
  var dateText = dateObj.toDateString();
  var timeText = dateObj.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) + " UTC";

  var statusName = launch.status.name;
  var statusEl = document.getElementById("featured-status");
  statusEl.innerText = statusName;

  if (statusName === "Go") {
    statusEl.className = "badge-green";
  } else {
    statusEl.className = "badge-yellow";
  }

  document.getElementById("featured-name").innerText = launch.name;
  document.getElementById("featured-agency").innerText =
    "🏢 " + launch.launch_service_provider.name + "   🚀 " + launch.rocket.configuration.name;

  document.getElementById("featured-date").innerText = dateText;
  document.getElementById("featured-time").innerText = timeText;

  if (launch.pad) {
    document.getElementById("featured-location").innerText = launch.pad.location.name;
    document.getElementById("featured-country").innerText = launch.pad.location.country_code;
  }

  if (launch.mission && launch.mission.description) {
    document.getElementById("featured-desc").innerText = launch.mission.description;
  } else {
    document.getElementById("featured-desc").innerText = "Details TBD.";
  }
}

function fillLaunchCard(index, launch) {
  var dateObj = new Date(launch.net);
  var dateText = dateObj.toDateString();
  var timeText = dateObj.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) + " UTC";
  var location = launch.pad ? launch.pad.location.name : "Unknown";

  document.getElementById("status-" + index).innerText = launch.status.name;

  document.getElementById("card-" + index).innerHTML =
    "<h4>" + launch.name + "</h4>" +
    "<p>🏢 " + launch.launch_service_provider.name + "</p>" +
    "<p>📅 " + dateText + "  🕒 " + timeText + "</p>" +
    "<p>📍 " + location + "</p>" +
    '<div class="card-btns">' +
      "<button>Details</button>" +
      '<button class="heart-btn">🤍</button>' +
    "</div>";
}



var planets = [
  {
    name: "Uranus", img: "https://cosmos-space-dashboard-route.vercel.app/images/uranus.png", distance: "19.19", diameter: "50,724",
    mass: "14.536", orbitalPeriod: "84.0 years", moons: 27, type: "Ice Giant",
    gravity: "8.69 m/s²", radius: "25,362 km", rotation: "17.24 hours",
    desc: "Uranus is the seventh planet from the Sun. It rotates on its side, making it unique among all the planets.",
    discoveredBy: "William Herschel", discoveredDate: "1781",
    perihelion: "2749 million km", aphelion: "3008 million km", eccentricity: "0.0457",
    axialTilt: "97.77°", avgTemp: "-197°C", escapeVelocity: "21.3 km/s",
    massText: "8.681 × 10^25 kg", density: "1.27 g/cm³"
  },
  {
    name: "Neptune", img: "https://cosmos-space-dashboard-route.vercel.app/images/neptune.png", distance: "30.07", diameter: "49,244",
    mass: "17.148", orbitalPeriod: "164.8 years", moons: 16, type: "Ice Giant",
    gravity: "11.15 m/s²", radius: "24,622 km", rotation: "16.11 hours",
    desc: "Neptune is the eighth planet from the Sun and has the strongest winds in the solar system.",
    discoveredBy: "Johann Galle", discoveredDate: "1846",
    perihelion: "4459 million km", aphelion: "4537 million km", eccentricity: "0.0113",
    axialTilt: "28.32°", avgTemp: "-201°C", escapeVelocity: "23.5 km/s",
    massText: "1.024 × 10^26 kg", density: "1.64 g/cm³"
  },
  {
    name: "Jupiter", img: "https://cosmos-space-dashboard-route.vercel.app/images/jupiter.png", distance: "5.20", diameter: "139,822",
    mass: "317.829", orbitalPeriod: "11.9 years", moons: 101, type: "Gas Giant",
    gravity: "24.79 m/s²", radius: "69,911 km", rotation: "9.93 hours",
    desc: "Jupiter is the largest planet in our solar system, famous for its Great Red Spot storm.",
    discoveredBy: "Known since antiquity", discoveredDate: "Ancient times",
    perihelion: "741 million km", aphelion: "817 million km", eccentricity: "0.0489",
    axialTilt: "3.13°", avgTemp: "-108°C", escapeVelocity: "59.5 km/s",
    massText: "1.898 × 10^27 kg", density: "1.33 g/cm³"
  },
  {
    name: "Mars", img: "https://cosmos-space-dashboard-route.vercel.app/images/jupiter.png", distance: "1.52", diameter: "6,779",
    mass: "0.107", orbitalPeriod: "1.9 years", moons: 2, type: "Terrestrial",
    gravity: "3.71 m/s²", radius: "3,389 km", rotation: "24.62 hours",
    desc: "Mars is called the Red Planet because of the iron oxide on its surface.",
    discoveredBy: "Known since antiquity", discoveredDate: "Ancient times",
    perihelion: "207 million km", aphelion: "249 million km", eccentricity: "0.0934",
    axialTilt: "25.19°", avgTemp: "-63°C", escapeVelocity: "5.0 km/s",
    massText: "6.39 × 10^23 kg", density: "3.93 g/cm³"
  },
  {
    name: "Mercury", img: "https://cosmos-space-dashboard-route.vercel.app/images/mars.png", distance: "0.39", diameter: "4,879",
    mass: "0.055", orbitalPeriod: "88 days", moons: 0, type: "Terrestrial",
    gravity: "3.7 m/s²", radius: "2,439.7 km", rotation: "1407.6 hours",
    desc: "Mercury is the smallest planet and the closest to the Sun.",
    discoveredBy: "Known since antiquity", discoveredDate: "Ancient times",
    perihelion: "46 million km", aphelion: "70 million km", eccentricity: "0.2056",
    axialTilt: "0.03°", avgTemp: "167°C", escapeVelocity: "4.3 km/s",
    massText: "3.285 × 10^23 kg", density: "5.43 g/cm³"
  },
  {
    name: "Saturn", img: "https://cosmos-space-dashboard-route.vercel.app/images/mars.png", distance: "9.54", diameter: "116,464",
    mass: "95.161", orbitalPeriod: "29.5 years", moons: 285, type: "Gas Giant",
    gravity: "10.44 m/s²", radius: "58,232 km", rotation: "10.7 hours",
    desc: "Saturn is famous for its beautiful ring system made of ice and rock.",
    discoveredBy: "Known since antiquity", discoveredDate: "Ancient times",
    perihelion: "1353 million km", aphelion: "1515 million km", eccentricity: "0.0565",
    axialTilt: "26.73°", avgTemp: "-139°C", escapeVelocity: "35.5 km/s",
    massText: "5.683 × 10^26 kg", density: "0.69 g/cm³"
  },
  {
    name: "Earth", img: "https://cosmos-space-dashboard-route.vercel.app/images/mercury.png", distance: "1.00", diameter: "12,742",
    mass: "1.000", orbitalPeriod: "1.0 years", moons: 1, type: "Terrestrial",
    gravity: "9.81 m/s²", radius: "6,371 km", rotation: "23.93 hours",
    desc: "Earth is the third planet from the Sun and the only planet known to harbor life. About 29% is land and 71% is water.",
    discoveredBy: "Known since antiquity", discoveredDate: "Ancient times",
    perihelion: "147.1 million km", aphelion: "152.1 million km", eccentricity: "0.01670",
    axialTilt: "23.44°", avgTemp: "15°C", escapeVelocity: "11.19 km/s",
    massText: "5.972 × 10^24 kg", density: "5.51 g/cm³"
  },
  {
    name: "Venus", img: "https://cosmos-space-dashboard-route.vercel.app/images/earth.png", distance: "0.72", diameter: "12,104",
    mass: "0.815", orbitalPeriod: "225 days", moons: 0, type: "Terrestrial",
    gravity: "8.87 m/s²", radius: "6,051.8 km", rotation: "5832.5 hours",
    desc: "Venus is the hottest planet in the solar system due to its thick atmosphere.",
    discoveredBy: "Known since antiquity", discoveredDate: "Ancient times",
    perihelion: "107 million km", aphelion: "109 million km", eccentricity: "0.0068",
    axialTilt: "177.4°", avgTemp: "464°C", escapeVelocity: "10.36 km/s",
    massText: "4.867 × 10^24 kg", density: "5.24 g/cm³"
  }
];

var currentPlanet = 6;
var planetsBuilt = false;

function buildPlanetsPage() {
  if (planetsBuilt === true) {
    return;
  }
  planetsBuilt = true;
  buildTable();
  showPlanet(currentPlanet);
}

function showPlanet(index) {
  currentPlanet = index;
  var p = planets[index];

  for (var i = 0; i < planets.length; i++) {
    document.getElementById("thumb-" + i).classList.remove("selected");
  }
  document.getElementById("thumb-" + index).classList.add("selected");

  document.getElementById("planet-img").src = p.img;
  document.getElementById("planet-img").alt = p.name;

  document.getElementById("planet-name").innerText = p.name;
  document.getElementById("planet-desc").innerText = p.desc;

  document.getElementById("planet-stats").innerHTML =
    '<div class="stat-item"><span>📏 Semi-major Axis</span><strong>' + p.distance + ' AU</strong></div>' +
    '<div class="stat-item"><span>⭕ Mean Radius</span><strong>' + p.radius + '</strong></div>' +
    '<div class="stat-item"><span>⚖️ Mass</span><strong>' + p.massText + '</strong></div>' +
    '<div class="stat-item"><span>💧 Density</span><strong>' + p.density + '</strong></div>' +
    '<div class="stat-item"><span>🔄 Orbital Period</span><strong>' + p.orbitalPeriod + '</strong></div>' +
    '<div class="stat-item"><span>🌐 Rotation Period</span><strong>' + p.rotation + '</strong></div>' +
    '<div class="stat-item"><span>🌙 Moons</span><strong>' + p.moons + '</strong></div>' +
    '<div class="stat-item"><span>🪐 Gravity</span><strong>' + p.gravity + '</strong></div>';

  document.getElementById("discovery-info").innerHTML =
    '<div class="detail-row"><span>Discovered By</span><span>' + p.discoveredBy + '</span></div>' +
    '<div class="detail-row"><span>Discovery Date</span><span>' + p.discoveredDate + '</span></div>' +
    '<div class="detail-row"><span>Body Type</span><span>Planet</span></div>' +
    '<div class="detail-row"><span>Type</span><span>' + p.type + '</span></div>';

  document.getElementById("quick-facts").innerHTML =
    "<li>Mass: " + p.massText + "</li>" +
    "<li>Surface gravity: " + p.gravity + "</li>" +
    "<li>Density: " + p.density + "</li>" +
    "<li>Axial tilt: " + p.axialTilt + "</li>";

  document.getElementById("orbital-info").innerHTML =
    '<div class="detail-row"><span>Perihelion</span><span>' + p.perihelion + '</span></div>' +
    '<div class="detail-row"><span>Aphelion</span><span>' + p.aphelion + '</span></div>' +
    '<div class="detail-row"><span>Eccentricity</span><span>' + p.eccentricity + '</span></div>' +
    '<div class="detail-row"><span>Axial Tilt</span><span>' + p.axialTilt + '</span></div>' +
    '<div class="detail-row"><span>Avg Temperature</span><span>' + p.avgTemp + '</span></div>' +
    '<div class="detail-row"><span>Escape Velocity</span><span>' + p.escapeVelocity + '</span></div>';
}

function buildTable() {
  var rows = "";
  for (var i = 0; i < planets.length; i++) {
    var p = planets[i];
    rows +=
      "<tr>" +
        "<td>" +
          '<div class="planet-cell">' +
            '<img src="' + p.img + '" alt="' + p.name + '">' +
            p.name +
          "</div>" +
        "</td>" +
        "<td>" + p.distance + "</td>" +
        "<td>" + p.diameter + "</td>" +
        "<td>" + p.mass + "</td>" +
        "<td>" + p.orbitalPeriod + "</td>" +
        "<td>" + p.moons + "</td>" +
        '<td><span class="type-tag">' + p.type + "</span></td>" +
      "</tr>";
  }
  document.getElementById("table-body").innerHTML = rows;
}