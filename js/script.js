/* Builds the top bar and sidebars on every page, and handles Like / Share / Search.
   Needs data.js to be loaded first. */
(function () {
  const ICON = {
    home:  '<svg viewBox="0 0 24 24"><path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z"/></svg>',
    work:  '<svg viewBox="0 0 24 24"><path d="M10 3h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4V5a2 2 0 0 1 2-2zm0 2v2h4V5z"/></svg>',
    pin:   '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>',
    grid:  '<svg viewBox="0 0 24 24"><path d="M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z"/></svg>',
    chat:  '<svg viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6 2 11c0 2.8 1.4 5.2 3.6 6.9V22l3.9-2.1c.8.2 1.6.3 2.5.3 5.5 0 10-4 10-9s-4.5-9-10-9z"/></svg>',
    bell:  '<svg viewBox="0 0 24 24"><path d="M12 22a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5-6.7V3a2 2 0 0 0-4 0v1.3A7 7 0 0 0 5 11v5l-2 2v1h18v-1z"/></svg>',
    search:'<svg viewBox="0 0 24 24"><path d="M10 2a8 8 0 1 0 4.9 14.3l5 5 1.4-1.4-5-5A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"/></svg>'
  };

  const page = location.pathname.split("/").pop() || "index.html";
  const nav = [
    {href:"home.html",      label:"Home",      icon:ICON.home},
    {href:"portfolio.html", label:"Portfolio", icon:ICON.work},
    {href:"contact.html",   label:"Contact",   icon:ICON.pin}
  ];

  /* ---------- top bar ---------- */
  const top = document.getElementById("topbar");
  if (top) {
    top.className = "topbar";
    top.innerHTML = `
      <div class="tb-left">
        <a class="logo" href="index.html" title="Welcome page">${OWNER.initials}</a>
        <label class="search">${ICON.search}<input id="searchBox" type="search" placeholder="Search my portfolio"></label>
      </div>
      <nav class="tb-nav">
        ${nav.map(n => `<a href="${n.href}" title="${n.label}" class="${n.href === page ? "active" : ""}">${n.icon}</a>`).join("")}
      </nav>
      <div class="tb-right">
        <a class="round" href="portfolio.html" title="Portfolio">${ICON.grid}</a>
        <a class="round" href="contact.html" title="Message me">${ICON.chat}</a>
        <a class="round" href="home.html" title="Notifications">${ICON.bell}</a>
        <a class="av" href="home.html" title="${OWNER.name}">${OWNER.initials}</a>
      </div>`;
  }

  /* ---------- left sidebar ---------- */
  const left = document.getElementById("leftbar");
  if (left) {
    left.className = "side left";
    left.innerHTML = `
      <div class="menu">
        <a href="home.html"><span class="av">${OWNER.initials}</span>${OWNER.name}</a>
        ${nav.map(n => `<a href="${n.href}" class="${n.href === page ? "active" : ""}"><span class="ico">${n.icon}</span>${n.label}</a>`).join("")}
        <div class="sep"></div>
        <h4>Shortcuts</h4>
        <a href="home.html#education"><span class="ico">🎓</span>Education</a>
        <a href="home.html#skills"><span class="ico">💻</span>Skills</a>
        <a href="home.html#awards"><span class="ico">🏆</span>Awards</a>
        <a href="home.html#hobbies"><span class="ico">🎯</span>Hobbies</a>
      </div>
      <p class="side-foot">© <span id="year"></span> ${OWNER.name} • HTML, CSS &amp; JavaScript</p>`;
    left.querySelectorAll(".ico").forEach(e => { if (!e.querySelector("svg")) e.style.filter = "grayscale(1)"; });
  }

  /* ---------- right sidebar ---------- */
  const right = document.getElementById("rightbar");
  if (right) {
    right.className = "side right";
    right.innerHTML = `
      <div class="widget">
        <h4>Activities</h4>
        ${activities.map(a => `
          <a class="mini" href="${a.url}" target="_blank" rel="noopener">
            <span class="m-ic" style="background:linear-gradient(135deg,${a.g[0]},${a.g[1]})"><span>${a.icon}</span></span>
            <span>${a.title.split(":")[0]}<small>${a.tag}</small></span>
          </a>`).join("")}
      </div>
      <div class="sep"></div>
      <div class="widget">
        <h4>Find me</h4>
        <a class="mini" href="contact.html"><span class="m-ic" style="background:var(--hover)"><span>📍</span></span><span>See my map<small>11 places around me</small></span></a>
      </div>`;
  }

  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- fill in your name wherever .js-name / .js-ini appear ---------- */
  document.querySelectorAll(".js-name").forEach(e => e.textContent = OWNER.name);
  document.querySelectorAll(".js-ini").forEach(e => e.textContent = OWNER.initials);

  /* ---------- Like / Share buttons ---------- */
  document.addEventListener("click", e => {
    const like = e.target.closest(".like");
    if (like) {
      like.classList.toggle("on");
      like.innerHTML = like.classList.contains("on") ? '<span class="i">👍</span> Liked' : '<span class="i">👍</span> Like';
    }
    const share = e.target.closest(".share");
    if (share) {
      try { navigator.clipboard.writeText(location.href); } catch (err) {}
      const old = share.innerHTML;
      share.textContent = "Link copied!";
      setTimeout(() => share.innerHTML = old, 1500);
    }
  });

  /* ---------- search box: Enter goes to the portfolio page ---------- */
  const box = document.getElementById("searchBox");
  if (box) {
    box.addEventListener("keydown", e => {
      if (e.key === "Enter" && !document.getElementById("feedList")) {
        location.href = "portfolio.html?q=" + encodeURIComponent(box.value);
      }
    });
  }
})();