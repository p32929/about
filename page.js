// Fills a page from data.js.  data-t="app.name" text · data-h="maker.donate" link ·
// data-s="app.icon" image · data-if="app.version" keep only if set ·
// <template data-each="contacts"> repeat, with "it." for the current one.
const query = new URLSearchParams(location.search);
const appId = Object.keys(APPS).find((id) => id === query.get("app")); // none: the list
const store = query.get("store") === "1"; // store versions of the apps must not lead to donating
const v = query.get("v") ?? "";

// Links to this site keep store and theme, so donating never shows up one tap later.
function pageUrl(id) {
  const to = new URLSearchParams();
  if (id) to.set("app", id);
  if (store) to.set("store", "1");
  if (query.has("theme")) to.set("theme", query.get("theme"));
  return "./?" + to;
}

const app = appId && { ...APPS[appId] };
if (app) {
  if (/^\d+(\.\d+)*$/.test(v) && v.length <= 14) app.version = v;
  app.bug = MAKER.whatsapp + "&text=" + encodeURIComponent(`Bug in ${app.name}${app.version ? " " + app.version : ""}: `);
}
const ctx = {
  app,
  maker: MAKER,
  donate: !store,
  contacts: MAKER.contacts.filter((c) => !(store && c.donates)),
  allApps: store ? pageUrl() : MAKER.allApps,
  apps: [...Object.entries(APPS).filter(([id]) => id !== appId).map(([id, a]) => ({ ...a, url: pageUrl(id) })), ...OTHER_APPS],
};

const root = document.documentElement;
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const setTheme = () => {
  const asked = query.get("theme");
  root.dataset.theme = asked === "dark" || asked === "light" ? asked : systemDark.matches ? "dark" : "light";
};
setTheme();
systemDark.addEventListener("change", setTheme);
(app ?? Object.values(APPS)[0]).colors.forEach(([fill, ink], i) => {
  root.style.setProperty(`--fill${i + 1}`, fill);
  root.style.setProperty(`--deep${i + 1}`, ink);
});
if (app) document.title = `About ${app.name}`;

function fill(scope, data) {
  const get = (path) => path.split(".").reduce((o, k) => o?.[k], data);
  scope.querySelectorAll("[data-if]").forEach((el) => get(el.dataset.if) || el.remove());
  scope.querySelectorAll("template[data-each]").forEach((t) => {
    for (const it of get(t.dataset.each)) {
      const copy = t.content.cloneNode(true);
      fill(copy, { ...data, it });
      t.before(copy);
    }
    t.remove();
  });
  scope.querySelectorAll("[data-t]").forEach((el) => (el.textContent = get(el.dataset.t) ?? el.textContent));
  scope.querySelectorAll("[data-s]").forEach((el) => (el.src = get(el.dataset.s) ?? el.src));
  scope.querySelectorAll("[data-h]").forEach((el) => {
    const url = get(el.dataset.h);
    if (!url) return;
    el.href = url;
    if (!url.startsWith("./")) Object.assign(el, { target: "_blank", rel: "noopener" });
  });
}

async function share() {
  const url = new URL("./?app=" + appId + (store ? "&store=1" : ""), location.href);
  const what = { title: app.name, text: `${app.name}: ${app.line}`, url: url.href };
  if (navigator.share) {
    try {
      return await navigator.share(what);
    } catch (e) {
      if (e.name === "AbortError") return; // closed the share sheet
    }
  }
  try {
    await navigator.clipboard.writeText(url.href);
  } catch {
    return prompt("Copy this link:", url.href);
  }
  say("Link copied");
}

let toast, timer;
function say(text) {
  toast.textContent = text;
  toast.classList.add("on");
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove("on"), 2200);
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.getElementById(app ? "letter" : "list").content.cloneNode(true);
  fill(page, ctx);
  document.body.append(page);
  if (app) document.querySelector("link[rel=icon]").href = app.icon;
  document.querySelectorAll("[data-share]").forEach((b) => b.addEventListener("click", share));
  toast = Object.assign(document.createElement("p"), { className: "toast" });
  toast.setAttribute("role", "status");
  document.body.append(toast);
});
