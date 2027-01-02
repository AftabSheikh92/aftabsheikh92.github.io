import {
  $,
  read,
  icon,
  badge,
  chips,
  projects,
  studies,
  milestones,
  skills,
  github,
  content,
  applyText,
} from "./data.js";
$("year").textContent = new Date().getFullYear();
function theme(light) {
  document.documentElement.dataset.theme = light ? "light" : "dark";
  document.querySelector('meta[name="theme-color"]').content = light
    ? "#fff8fb"
    : "#1c0e18";
  $("theme").innerHTML = icon(light ? "Sun" : "Moon");
  $("theme").setAttribute(
    "aria-label",
    light ? "Switch to dark theme" : "Switch to light theme",
  );
}
theme(document.documentElement.dataset.theme !== "dark");
$("theme").onclick = () => {
  theme(document.documentElement.dataset.theme !== "light");
  try {
    localStorage.setItem("as-theme", document.documentElement.dataset.theme);
  } catch {}
};
function toggle(open) {
  $("links").classList.toggle("open", open);
  $("menu").setAttribute("aria-expanded", String(open));
  $("menu").innerHTML = icon(open ? "X" : "Menu");
}
$("menu").onclick = () => toggle(!$("links").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest(".bar") || e.target.closest("a")) toggle(false);
});
function route() {
  let key = location.hash.slice(1);
  if (key === "work") key = "projects";
  if (key === "notes") key = "blog";
  if (!$(key)?.classList.contains("page")) key = "home";
  for (const page of document.querySelectorAll(".page"))
    page.hidden = page.id !== key;
  for (const a of document.querySelectorAll("nav a")) {
    if (a.hash === "#" + key) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  toggle(false);
  if (location.hash === "#main") $("main").focus();
  window.scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();
$("work").innerHTML = projects
  .map(
    (p, i) =>
      `<article class="card project"><div class="preview"><img alt="" src="/assets/${p.id}.svg">${i === 0 ? "<b>Featured</b>" : ""}</div><div class="project-body"><div class="between"><h3>${p.name}</h3><small>${p.category}</small></div><p data-copy="${p.id}"></p>${chips(p.tags)}<div class="actions">${p.url ? `<a class="btn compact primary" href="${p.url}">Live Demo ${icon("ArrowUpRight")}</a>` : ""}<a class="btn compact" href="${github}/${p.repo}">${icon("Github")} GitHub</a></div></div></article>`,
  )
  .join("");
const areas = [
  ["Programming", "CodeXml", skills.Languages],
  ["Web development", "Globe", ["HTML", "CSS", "JavaScript"]],
  ["AI & data", "BrainCircuit", ["Machine learning", "Data science", "DBMS"]],
  ["Connected devices", "Radio", ["Web Speech", "Web Bluetooth", "IoT"]],
  ["Systems", "Terminal", ["Linux", "Networking", "macOS"]],
  ["Development", "GitBranch", ["Git", "GitHub", "Python scripts"]],
];
$("skill-cards").innerHTML = areas
  .map(
    ([title, name, t]) =>
      `<article class="card">${badge(name)}<h3>${title}</h3>${chips(t)}</article>`,
  )
  .join("");
$("timeline").innerHTML = studies
  .map(
    ([date, degree, school, score]) =>
      `<article class="card row">${badge("GraduationCap")}<div><small class="accent">${date}</small><h3>${degree}</h3><p>${school} · ${score}</p></div></article>`,
  )
  .join("");
$("achievements-list").innerHTML =
  milestones
    .map(
      ([title, detail, date], i) =>
        `<article class="card"><div class="between">${badge(["Terminal", "Trophy", "Network", "BrainCircuit", "Award"][i])}<small>${date}</small></div><h3>${title}</h3><p>${detail}</p></article>`,
    )
    .join("") +
  '<a class="card" href="/resume/">' +
  badge("FileText") +
  "<h3>My Resume " +
  icon("ArrowUpRight") +
  "</h3><p>View my education, projects and training together.</p></a>";
const posts = [
  [
    "Stack",
    "Matching brackets",
    "Push each opening bracket onto a stack. When a closing bracket appears, it must match the most recent opener. A valid string leaves the stack empty.",
    "0020-valid-parentheses",
  ],
  [
    "Linked lists",
    "Merging sorted lists",
    "Compare the nodes at the front of both lists. Attach the smaller one to the result and advance its pointer. When one list runs out, append the rest of the other.",
    "0021-merge-two-sorted-lists",
  ],
  [
    "Search",
    "Binary search",
    "Each comparison with the middle value of a sorted array rules out half of the remaining positions. Stop when you find the target or the interval is empty.",
    "0704-binary-search",
  ],
];
$("notes").innerHTML = posts
  .map(
    ([tag, title, text, dir]) =>
      `<article class="card story"><span class="label">${tag}</span><h3>${title}</h3><p>${text}</p><a class="accent" href="${github}/leetcode-solutions/blob/main/Easy/${dir}/cpp.cpp">Read the C++ solution ${icon("ArrowUpRight")}</a></article>`,
  )
  .join("");
const welcome = $("welcome");
const shortcuts = [
  ["About", "UserRound", "My story and interests"],
  ["Projects", "BriefcaseBusiness", "Apps and tools I’ve built"],
  ["Skills", "Sparkles", "Languages and tools"],
  ["Education", "GraduationCap", "My academic journey"],
  ["Achievements", "Trophy", "Training and milestones"],
  ["Blog", "BookOpen", "Notes on algorithms"],
  ["Contact", "Mail", "Ways to connect"],
];
$("shortcuts").innerHTML = shortcuts
  .map(
    ([name, i, sub]) =>
      `<a href="#${name.toLowerCase()}">${badge(i)}<span>${name}<small>${sub}</small></span>${icon("ArrowRight")}</a>`,
  )
  .join("");
$("shortcuts").onclick = (e) => {
  if (e.target.closest("a")) welcome.close();
};
$("tour").onclick = () => welcome.showModal();
$("explore").onclick = () => welcome.close();
$("welcome-ask").onclick = () => {
  welcome.close();
  $("launcher").click();
};
welcome.onclose = () => {
  try {
    localStorage.setItem("as-welcomed", "yes");
  } catch {}
};
const preview =
  new URLSearchParams(location.search).has("preview") &&
  read("session")?.until > Date.now();
try {
  if (!location.hash && !preview && !localStorage.getItem("as-welcomed"))
    welcome.showModal();
} catch {}
if (preview) $("draft").hidden = false;
content()
  .then((live) => applyText(preview ? read("draft", live) : live))
  .catch(() => {
    document
      .querySelectorAll("#work [data-copy]")
      .forEach((p, i) => (p.textContent = projects[i].tags.join(" · ")));
  });
