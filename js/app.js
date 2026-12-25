const byId = (id) => document.getElementById(id);

// Counts whole days in the visitor's own time zone, so the wallpaper and
// quote change at their midnight and stay the same all day.
function dayNumber(date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
}

function pickForDay(list, day) {
  return list[day % list.length];
}

function greetingFor(hour) {
  const started = CONFIG.greetings.filter((greeting) => greeting.from <= hour);
  return (started.at(-1) ?? CONFIG.greetings.at(-1)).text;
}

function showTime(now) {
  const hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const shownHours = CONFIG.use24HourClock
    ? String(hours).padStart(2, "0")
    : hours % 12 || 12;

  byId("clock").textContent = `${shownHours}:${minutes}`;
  byId("clock").dateTime = `${String(hours).padStart(2, "0")}:${minutes}`;
  byId("greeting").textContent = `${greetingFor(hours)}, ${CONFIG.name}.`;
}

function showWallpaper(photo) {
  const image = byId("wallpaper");
  image.classList.remove("is-ready");
  image.onload = () => image.classList.add("is-ready");
  image.style.objectPosition = photo.focus ?? "50% 50%";
  image.src = `wallpapers/${photo.file}`;

  byId("place-name").textContent = photo.place;
  byId("credit").textContent = `Photo by ${photo.author} on Unsplash`;
  byId("credit").href = photo.source;
}

function showQuote(quote) {
  byId("quote-text").textContent = `“${quote.text}”`;
  byId("quote-author").textContent = quote.author;
}

let copyTimer;

async function copyQuote() {
  const button = byId("copy-quote");
  const text = `${byId("quote-text").textContent}\n— ${byId("quote-author").textContent}`;
  let copied = true;

  try {
    await navigator.clipboard.writeText(text);
  } catch {
    copied = false;
  }

  button.classList.toggle("is-copied", copied);
  byId("copy-status").textContent = copied ? "Copied" : "Couldn’t copy";

  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    button.classList.remove("is-copied");
    byId("copy-status").textContent = "";
  }, 2000);
}

byId("copy-quote").addEventListener("click", copyQuote);

let shownDay;

function update() {
  const now = new Date();
  showTime(now);

  const today = dayNumber(now);
  if (today !== shownDay) {
    shownDay = today;
    showWallpaper(pickForDay(WALLPAPERS, today));
    showQuote(pickForDay(QUOTES, today));
  }
}

update();
setInterval(update, 1000);
