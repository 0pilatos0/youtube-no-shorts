// Opens /shorts/<id> URLs in the regular watch player instead.
function redirectShorts() {
  const match = location.pathname.match(/^\/shorts\/([\w-]+)/);
  if (match) {
    location.replace(`/watch?v=${match[1]}`);
  }
}

redirectShorts();

// YouTube is a single-page app, so in-page navigation doesn't reload the script.
document.addEventListener("yt-navigate-start", redirectShorts);
document.addEventListener("yt-navigate-finish", redirectShorts);
window.addEventListener("popstate", redirectShorts);
