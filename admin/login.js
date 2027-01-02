import { $, save, read, copy, icon } from "../data.js";
import { logEvent, responseCode, payload, device, isLive } from "./session.js";
let request = null,
  method = "QR",
  ticker;
function show(id, yes) {
  $(id).hidden = !yes;
}
function render() {
  const qr = method === "QR";
  $("qr").setAttribute("aria-pressed", String(qr));
  $("tap").setAttribute("aria-pressed", String(!qr));
  show("tap-section", !qr);
  for (const id of ["qr-section", "steps", "phone"]) show(id, qr && !!request);
  for (const id of ["timer", "payload"]) show(id, !!request);
  show("request", !request);
  show("match", !!request && !qr);
  show("sim-match", !!request && !qr);
  for (const id of ["approve", "reject", "expire"]) $(id).disabled = !request;
  $("tap-title").textContent = request ? "Match the code" : "One-Tap Approval";
  $("explain").textContent = request
    ? "Compare these digits with the companion simulator below, then approve or reject this request."
    : "Start a preview request to get a 4-digit match code. Use the companion simulator below to approve or reject it.";
  $("phone-code").value = "";
  $("sim-message").textContent = "";
}
function stop(status) {
  const old = request;
  clearInterval(ticker);
  request = null;
  render();
  if (old) logEvent(old.method, status);
  $("outcome").textContent =
    "Request " + status.toLowerCase() + ". Start a new request to continue.";
  $("sim-message").textContent = $("outcome").textContent;
  show("retry", method === "QR");
}
function tick() {
  if (!isLive(request)) {
    stop("Expired");
    return;
  }
  const t = Math.ceil((request.until - Date.now()) / 1000);
  $("time").textContent = t + "s";
  $("progress").style.width = (t / 60) * 100 + "%";
}
function start(mode, launch = true) {
  clearInterval(ticker);
  method = mode;
  request = null;
  show("retry", false);
  $("outcome").textContent = "";
  if (!launch) {
    render();
    return;
  }
  const id =
    "ch_" +
    Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) =>
      b.toString(16).padStart(2, "0"),
    ).join("");
  const until = Date.now() + 60000;
  request = { id, method, until, issued: Date.now(), attempts: 0 };
  $("challenge").textContent = id;
  if (method === "QR") {
    request.value = payload(id, until);
    QRCode.toCanvas($("code"), request.value, {
      width: 528,
      margin: 4,
      color: { dark: "#080a19", light: "#ffffff" },
    }).catch(() => {
      $("outcome").textContent =
        "QR unavailable. Refresh or use the simulator.";
    });
  } else {
    request.code = String(Math.floor(Math.random() * 9000) + 1000);
    request.value = JSON.stringify({
      preview: true,
      id,
      method,
      until,
      code: request.code,
    });
    $("match").textContent = request.code;
    $("sim-match").textContent = "Match code · " + request.code;
  }
  render();
  tick();
  ticker = setInterval(tick, 250);
}
function approve(source) {
  if (!isLive(request)) return stop("Expired");
  const now = Date.now(),
    { method, id, code, issued } = request;
  const session = {
    method,
    id,
    code,
    issued,
    source,
    start: now,
    until: now + 8 * 3600000,
    device: device(),
  };
  if (!save("session", session)) {
    $("outcome").textContent =
      "Allow session storage in this browser to open the preview.";
    return;
  }
  logEvent(method, "Approved");
  clearInterval(ticker);
  request = null;
  location.replace("/admin/dashboard/");
}
$("verification").onsubmit = async (e) => {
  e.preventDefault();
  const current = request;
  if (!current || current.method !== "QR") return;
  const answer = await responseCode(current.value);
  if (current !== request) return;
  if (!isLive(current)) return stop("Expired");
  if ($("phone-code").value === answer) return approve("Android companion");
  if (++current.attempts >= 5) return stop("Rejected");
  $("outcome").textContent =
    "That code doesn’t match. Scan the current QR code and try again.";
  $("phone-code").select();
};
$("qr").onclick = () => start("QR");
$("tap").onclick = () => start("One-Tap", false);
$("request").onclick = () => {
  start("One-Tap");
  $("sim").open = true;
};
$("copy").onclick = () => {
  if (request) copy($("copy"), request.value);
};
$("refresh").onclick = $("retry").onclick = () => start(method);
$("approve").onclick = () => approve("Companion simulator");
$("reject").onclick = () => stop("Rejected");
$("expire").onclick = () => stop("Expired");
const pin = $("pin");
let code = "",
  entry = "",
  passed = false;
function paint() {
  [...pin.querySelectorAll(".digits span")].forEach((s, i) => {
    s.textContent = entry[i] || "";
    s.classList.toggle("active", i === entry.length);
  });
}
function enter() {
  code = String(10000 + Math.floor(Math.random() * 90000));
  entry = "";
  $("demo-pin").textContent = "Preview PIN · " + code;
  $("pin-error").textContent = "";
  paint();
  pin.showModal();
}
pin.onclose = () => {
  if (!passed) location.replace("/#home");
};
function input(key) {
  if (key === "Close") return pin.close();
  $("pin-error").textContent = "";
  if (key === "Delete" || key === "Backspace") entry = entry.slice(0, -1);
  else if (/^[0-9]$/.test(key)) entry += key;
  if (entry.length === 5) {
    if (entry === code) {
      passed = true;
      pin.close();
      if (read("session")?.until > Date.now())
        return location.replace("/admin/dashboard/");
      show("login", true);
      start("QR");
      return;
    }
    entry = "";
    $("pin-error").textContent = "Try the preview PIN shown above.";
  }
  paint();
}
for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, "Close", 0, "Delete"]) {
  const b = document.createElement("button");
  b.textContent = n;
  b.onclick = () => input(String(n));
  $("pad").append(b);
}
document.addEventListener("keydown", (e) => {
  if (pin.open) input(e.key);
});
if (location.hash.startsWith("#preview=")) {
  show("companion", true);
  $("scan-info").textContent =
    "Open the Aftab Authenticator app on Android and scan the QR code on your other screen. Use the app’s scanner to unlock with your phone.";
} else enter();
