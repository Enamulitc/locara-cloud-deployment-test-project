// Ask the server which copy answered; nginx fills this in (see nginx.conf /info).
fetch("/info", { cache: "no-store" })
  .then((r) => r.json())
  .then((info) => {
    document.getElementById("instance").textContent = info.instance;
    document.getElementById("time").textContent = info.time;
  })
  .catch(() => {
    document.getElementById("instance").textContent = "unknown (opened without the server?)";
  });
