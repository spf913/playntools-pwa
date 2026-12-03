/* Play n Tools launcher (PWA). Plain ES5, no outside requests: the list ships in data.js,
   every game and tool opens on playntools.com. Favourites are kept in this browser only. */
(function (w, d) {
  "use strict";
  var D = w.PNT_DATA, SITE = D.site.replace(/\/+$/, ""), names = {}, items, cat = "newest", favs = {}, KEY = "pnt-launcher-favs";
  D.categories.forEach(function (c) { names[c[0]] = c[1]; });
  items = D.products.map(function (p) { return { slug: p[0], title: p[1], kind: p[2], path: p[3], summary: p[4], cat: p[5], num: p[6] }; });
  try { favs = JSON.parse(w.localStorage.getItem(KEY) || "{}") || {}; } catch (e) { favs = {}; }
  function $(id) { return d.getElementById(id); }
  function el(tag, cls, text) { var e = d.createElement(tag); if (cls) { e.className = cls; } if (text !== undefined) { e.textContent = text; } return e; }
  function url(it) { return SITE + it.path; }
  function saveFavs() { try { w.localStorage.setItem(KEY, JSON.stringify(favs)); } catch (e) { return; } }
  function chips() {
    var box = $("cats"), list = [["newest", "Newest"], ["favs", "★ Favourites"]].concat(D.categories.filter(function (c) { return items.some(function (it) { return it.cat === c[0]; }); }));
    while (box.firstChild) { box.removeChild(box.firstChild); }
    list.forEach(function (c) { var b = el("button", "chip", c[1]); b.type = "button"; b.setAttribute("aria-pressed", String(c[0] === cat)); b.addEventListener("click", function () { cat = c[0]; chips(); render(); }); box.appendChild(b); });
  }
  function render() {
    var words = $("q").value.toLowerCase().split(/\s+/).filter(function (x) { return x; }), list;
    list = items.filter(function (it) {
      if (cat === "favs" && !favs[it.slug]) { return false; }
      if (cat !== "newest" && cat !== "favs" && it.cat !== cat) { return false; }
      var text = (it.title + " " + it.summary + " " + names[it.cat]).toLowerCase();
      return words.every(function (x) { return text.indexOf(x) >= 0; });
    });
    if (cat === "newest") { list.sort(function (a, b) { return b.num - a.num; }); if (!words.length) { list = list.slice(0, 40); } }
    else { list.sort(function (a, b) { return a.title.toLowerCase() < b.title.toLowerCase() ? -1 : 1; }); }
    var shown = list.slice(0, 200), ul = $("list");
    while (ul.firstChild) { ul.removeChild(ul.firstChild); }
    shown.forEach(function (it) {
      var li = el("li", "item"), a = el("a"), t = el("span", "t", it.title);
      a.href = url(it); a.target = "_blank"; a.rel = "noopener";
      a.appendChild(t); a.appendChild(el("span", "k", (it.kind === "game" ? "Game" : "Tool") + " · " + names[it.cat])); a.appendChild(el("div", "s", it.summary));
      var s = el("button", "star", "★"); s.type = "button"; s.setAttribute("aria-pressed", String(!!favs[it.slug])); s.setAttribute("aria-label", (favs[it.slug] ? "Remove " : "Add ") + it.title + (favs[it.slug] ? " from" : " to") + " favourites");
      s.addEventListener("click", function () { if (favs[it.slug]) { delete favs[it.slug]; } else { favs[it.slug] = 1; } saveFavs(); render(); });
      li.appendChild(a); li.appendChild(s); ul.appendChild(li);
    });
    $("count").textContent = cat === "favs" && !list.length ? "No favourites yet: tap the star next to any game or tool." : (list.length === 0 ? "Nothing found." : (cat === "newest" && !words.length ? "The 40 newest of " + items.length + " games and tools" : list.length + (list.length === 1 ? " result" : " results") + (list.length > 200 ? " (first 200 shown)" : "")));
  }
  function randomOf(kind) { var pool = items.filter(function (it) { return it.kind === kind; }); w.open(url(pool[Math.floor(Math.random() * pool.length)]), "_blank", "noopener"); }
  $("q").addEventListener("input", render, false);
  $("rgame").addEventListener("click", function () { randomOf("game"); }, false);
  $("rtool").addEventListener("click", function () { randomOf("tool"); }, false);
  var prompt = null;
  w.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); prompt = e; $("install").hidden = false; });
  $("install").addEventListener("click", function () { if (prompt) { prompt.prompt(); prompt = null; $("install").hidden = true; } }, false);
  $("ver").textContent = "List version " + D.version + ", " + items.length + " games and tools.";
  if (w.location.hash === "#favs") { cat = "favs"; }
  chips(); render();
  if ("serviceWorker" in w.navigator) { w.navigator.serviceWorker.register("sw.js").catch(function () { return null; }); }
}(window, document));
