import {
  $,
  icon,
  badge,
  read,
  save,
  copy,
  projects,
  skills,
  milestones,
  studies,
  content,
  applyText,
  chips,
  github,
} from "../../data.js";
import { email, stamp, endSession } from "../session.js";
const session = read("session");
function active() {
  const s = read("session");
  if (!s || s.until <= Date.now() || s.id !== session?.id) {
    $("board").hidden = true;
    location.replace("/admin/");
    return false;
  }
  return true;
}
if (active()) {
  $("board").hidden = false;
  setInterval(active, 3000);
  addEventListener("pageshow", active);
  $("logout").onclick = $("revoke").onclick = endSession;
  const { method, device, start, until, id, issued, source } = session;
  const logo = method === "QR" ? "QrCode" : "BellRing";
  $("identity").innerHTML = icon(logo) + method + " Preview · " + email;
  $("summary").textContent =
    method + " via " + source + " · " + stamp(start) + " · " + device;
  function nav() {
    const page =
      [...document.querySelectorAll(".pages section")].find(
        (s) => "#" + s.id === location.hash,
      ) || $("overview");
    for (const p of document.querySelectorAll(".pages section"))
      p.hidden = p !== page;
    for (const a of document.querySelectorAll(".sidebar a")) {
      if (a.hash === "#" + page.id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    window.scrollTo(0, 0);
  }
  addEventListener("hashchange", nav);
  nav();
  const events = read("events", []);
  const stats = [
    ["Projects", "FolderGit2", projects.length, "Live in portfolio"],
    [
      "Skills Tracked",
      "Sparkles",
      Object.values(skills).flat().length,
      "Across three groups",
    ],
    [
      "Milestones",
      "GraduationCap",
      milestones.length,
      studies.length + " education entries",
    ],
    ["Auth Events", "Activity", events.length, "Current browser tab"],
  ];
  $("stats").innerHTML = stats
    .map(
      ([title, img, value, info]) =>
        `<div class="card"><div class="between">${title}${badge(img)}</div><strong>${value}</strong>${info}</div>`,
    )
    .join("");
  let full = false;
  function activity() {
    $("events").replaceChildren();
    for (const event of events.slice(0, full ? 40 : 5)) {
      const div = document.createElement("div");
      div.className = "row inset";
      div.innerHTML =
        badge(event.method === "QR" ? "QrCode" : "BellRing") +
        "<div><b></b><p></p></div><span></span>";
      div.querySelector("b").textContent = event.method + " Login";
      div.querySelector("p").textContent =
        event.device + " · " + stamp(event.time);
      const result = div.lastElementChild;
      result.textContent = event.status;
      result.className =
        event.status === "Approved"
          ? "good"
          : event.status === "Rejected"
            ? "bad"
            : "warn";
      $("events").append(div);
    }
    $("details").textContent = full ? "Show less" : "View details";
    if (full) {
      const p = document.createElement("p");
      p.textContent = "Latest approval · " + source + " · " + id;
      $("events").prepend(p);
    }
  }
  activity();
  $("details").onclick = () => {
    full = !full;
    activity();
  };
  const fields = [
    ["Companion profile", "Smartphone", email],
    ["Auth method", logo, method + " preview"],
    ["Device", "KeyRound", device],
    ["Session expires", "Clock", stamp(until)],
  ];
  for (const [label, img, val] of fields) {
    const d = document.createElement("div");
    d.className = "inset";
    d.innerHTML = icon(img) + " " + label + "<b></b>";
    d.lastElementChild.textContent = val;
    $("session").append(d);
  }
  const schema = {
    id,
    method: method === "QR" ? "qr" : "one_tap",
    status: "approved",
    mode: "preview",
    source,
    device,
    createdAt: stamp(issued),
    expiresAt: stamp(issued + 60000),
  };
  const push = {
    data: {
      type: "ADMIN_LOGIN_REQUEST",
      challengeId: id,
      origin: location.host,
      code4: session.code || "1234",
      device,
      expiresAt: String(issued + 60000),
    },
    android: { priority: "high" },
  };
  for (const [key, data] of Object.entries({ schema, push })) {
    $("copy-" + key).onclick = () => copy($("copy-" + key), $(key).textContent);
    $(key).textContent = JSON.stringify(data, null, 2);
  }
  $("levels").innerHTML = Object.entries(skills)
    .map(
      ([group, list]) =>
        `<article class="card"><h2>${group}</h2>${list.map((t) => `<div class="skill-row">${t}${icon("Check")}</div>`).join("")}</article>`,
    )
    .join("");
  $("milestones").innerHTML = milestones
    .map(
      ([title, info, date]) =>
        `<div class="inset"><b>${title}</b><p>${info} · ${date}</p><div class="track"><div></div></div></div>`,
    )
    .join("");
  $("schools").innerHTML = studies
    .map(
      ([date, degree, school, detail]) =>
        `<div class="inset"><small>${date}</small><b>${degree}</b><p>${school}</p><p>${detail}</p></div>`,
    )
    .join("");
  for (const label of ["All", ...new Set(projects.map((p) => p.category))]) {
    const b = document.createElement("button");
    b.textContent = label;
    b.setAttribute("aria-pressed", String(label === "All"));
    b.onclick = () => {
      for (const other of $("filters").children)
        other.setAttribute("aria-pressed", String(other === b));
      for (const c of $("cards").children)
        c.hidden = !(label === "All" || label === c.dataset.type);
    };
    $("filters").append(b);
  }
  $("cards").innerHTML = projects
    .map(
      (p, i) =>
        `<article class="card project" data-type="${p.category}"><div class="preview"><img alt="" src="/assets/${p.id}.svg">${i ? "" : "<b>Featured</b>"}</div><div class="project-body"><div class="between"><h3>${p.name}</h3><small>${p.category}</small></div><p data-copy="${p.id}"></p>${chips(p.tags)}<div class="between card-end"><button data-edit="${p.id}">Edit draft</button><a href="${github}/${p.repo}" aria-label="View ${p.name} repository">${icon("ArrowUpRight")}</a></div></div></article>`,
    )
    .join("");
  content()
    .then((live) => {
      let draft = read("draft", live);
      applyText(draft);
      const form = $("draft-form");
      const inputs = [
        ["intro", "Homepage introduction"],
        ["status", "Status"],
        ...projects.map((p) => [p.id, p.name]),
      ];
      for (const [key, label] of inputs) {
        const l = document.createElement("label");
        l.textContent = label;
        const t = document.createElement("textarea");
        t.value = draft[key];
        t.name = key;
        t.id = "edit-" + key;
        t.maxLength = key === "status" ? 40 : 270;
        t.rows = key === "status" ? 1 : 3;
        t.required = true;
        l.append(t);
        $("fields").append(l);
      }
      function persist() {
        if (!form.reportValidity()) return false;
        draft = Object.fromEntries(new FormData(form));
        if (Object.values(draft).some((t) => !t.trim())) {
          $("draft-status").textContent = "Complete every field.";
          return false;
        }
        if (!save("draft", draft)) return false;
        applyText(draft);
        return true;
      }
      document.querySelectorAll("[data-edit]").forEach(
        (b) =>
          (b.onclick = () => {
            $("editor").open = true;
            $("edit-" + b.dataset.edit).focus();
          }),
      );
      form.oninput = () => {
        $("draft-status").textContent = "Unsaved preview changes";
      };
      form.onsubmit = (e) => {
        e.preventDefault();
        if (persist()) location.assign("/?preview=1#projects");
      };
      $("export").onclick = () => {
        if (persist()) copy($("export"), JSON.stringify(draft, null, 2));
      };
      $("discard").onclick = () => {
        save("draft", null);
        draft = live;
        applyText(live);
        for (const [key] of inputs) $("edit-" + key).value = live[key];
        $("draft-status").textContent = "Restored the published version.";
      };
    })
    .catch(() => {
      $("editor").textContent =
        "Portfolio data unavailable. Refresh to try again.";
    });
}
