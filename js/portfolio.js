/* Builds the stories row and the activity posts on portfolio.html.
   Every activity opens in a NEW TAB. Edit the list in data.js. */
const storiesEl = document.getElementById("stories");
const feedEl = document.getElementById("feedList");

activities.forEach(a => {
  const s = document.createElement("a");
  s.className = "story";
  s.href = a.url; s.target = "_blank"; s.rel = "noopener";
  s.style.background = `linear-gradient(160deg,${a.g[0]},${a.g[1]})`;
  s.innerHTML = `<span>${a.icon}</span><b>${a.title.split(":")[0]}</b>`;
  storiesEl.appendChild(s);
});

function render(filter) {
  const q = (filter || "").toLowerCase().trim();
  feedEl.innerHTML = "";
  const list = activities.filter(a => (a.title + a.desc + a.tag).toLowerCase().includes(q));
  if (!list.length) { feedEl.innerHTML = '<div class="card empty">No activities match your search.</div>'; return; }

  list.forEach(a => {
    const post = document.createElement("article");
    post.className = "card";
    post.innerHTML = `
      <div class="post-h">
        <div class="av">${OWNER.initials}</div>
        <div><b>${OWNER.name}</b><small>${a.tag} · Activity · Public</small></div>
      </div>
      <div class="post-b"><p>${a.desc}</p></div>
      <a class="media" href="${a.url}" target="_blank" rel="noopener"
         style="background:linear-gradient(135deg,${a.g[0]},${a.g[1]})">
        <span class="badge">${a.tag}</span><span>${a.icon}</span>
      </a>
      <div class="link-bar">
        <div><small>My portfolio</small><b>${a.title}</b></div>
        <a class="btn ghost" href="${a.url}" target="_blank" rel="noopener">Open in new tab ↗</a>
      </div>
      <div class="post-a" style="margin-top:6px">
        <button class="like"><span class="i">👍</span> Like</button>
        <a href="contact.html"><span class="i">💬</span> Comment</a>
        <button class="share"><span class="i">↗️</span> Share</button>
      </div>
      <div style="height:6px"></div>`;
    feedEl.appendChild(post);
  });
}

const box = document.getElementById("searchBox");
const startQ = new URLSearchParams(location.search).get("q") || "";
if (box) { box.value = startQ; box.addEventListener("input", () => render(box.value)); }
render(startQ);