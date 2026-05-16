// Featured games (bento)
const games = [
  { title: "ARCLIGHT",        tag: "FPS · 2026",         img: "assets/game1.jpg", span: "col-span-2 row-span-2", rating: "9.4" },
  { title: "EMERALD HOLLOW",  tag: "Open World · RPG",   img: "assets/game2.jpg", span: "col-span-2",            rating: "9.1" },
  { title: "NEONDRIFT",       tag: "Racing · Arcade",    img: "assets/game3.jpg", span: "",                      rating: "8.7" },
  { title: "WORLDS FINALS",   tag: "Esports · Live",     img: "assets/game4.jpg", span: "col-span-3",            rating: "LIVE" },
];

const bento = document.getElementById("bento");
games.forEach(g => {
  const a = document.createElement("article");
  a.className = "tile " + g.span;
  a.innerHTML = `
    <img src="${g.img}" alt="${g.title}" loading="lazy" />
    <div class="tile-rating">${g.rating}</div>
    <div class="tile-body">
      <div class="kicker">${g.tag}</div>
      <h3 class="display">${g.title}</h3>
    </div>
  `;
  bento.appendChild(a);
});

// Apply bento spans via CSS only on md+
const style = document.createElement("style");
style.textContent = `
@media (min-width: 768px) {
  .tile.col-span-2 { grid-column: span 2; }
  .tile.col-span-3 { grid-column: span 3; }
  .tile.row-span-2 { grid-row: span 2; }
}`;
document.head.appendChild(style);

// News list
const news = [
  { cat: "Patch Notes", title: "Arclight 2.4 lands with reworked recoil model and three new maps", time: "2h ago" },
  { cat: "Interview",   title: "Inside Hollow Studio: building a forest you can listen to",          time: "8h ago" },
  { cat: "Esports",     title: "Team Vortex sweeps the Pacific Qualifier 3-0",                        time: "yesterday" },
  { cat: "Hardware",    title: "We tested 14 mech keyboards under 1.2ms input lag",                   time: "2d ago" },
];

const list = document.getElementById("news-list");
news.forEach((n, i) => {
  const row = document.createElement("a");
  row.href = "#";
  row.className = "news-row";
  row.innerHTML = `
    <div class="news-left">
      <span class="news-num">0${i + 1}</span>
      <div>
        <div class="kicker">${n.cat}</div>
        <div class="news-title">${n.title}</div>
      </div>
    </div>
    <div class="news-meta">
      <span>${n.time}</span>
      <span>↗</span>
    </div>
  `;
  list.appendChild(row);
});
