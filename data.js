export const github = "https://github.com/AftabSheikh92";
export const linkedIn = "https://www.linkedin.com/in/aftab-sheikh-15408535b/";
export const projects = [
  {
    id: "sanu",
    name: "SANU AI Pendant",
    category: "IoT",
    tags: ["JavaScript", "Web Speech", "Web Bluetooth"],
    repo: "sanu-ai-pendant",
    url: "https://aftabsheikh92.github.io/sanu-ai-pendant/",
  },
  {
    id: "adhunt",
    name: "AdHunt India",
    category: "Web",
    tags: ["JavaScript", "SerpApi", "Vercel"],
    repo: "adhunt-india",
    url: "https://adhunt-india.vercel.app/",
  },
  {
    id: "wifi",
    name: "WifiSpeed",
    category: "macOS",
    tags: ["Swift", "macOS"],
    repo: "wifi-speed",
  },
  {
    id: "leetcode",
    name: "LeetCode Solutions",
    category: "Algorithms",
    tags: ["C++", "Python"],
    repo: "leetcode-solutions",
  },
];
export const skills = {
  Languages: ["Python", "JavaScript", "C++", "Java", "Swift"],
  "Web & devices": ["HTML", "CSS", "Web Speech", "Web Bluetooth", "IoT"],
  "Tools & systems": ["Git", "GitHub", "Linux", "Networking", "DBMS"],
};
export const studies = [
  [
    "2025 – Present",
    "B.Tech in Computer Science & Engineering (AI & ML)",
    "Parul University, Vadodara",
    "8.66 CGPA through Semester II",
  ],
  [
    "2022 – May 2025",
    "Diploma in Computer Engineering",
    "Parul University, Vadodara",
    "9.67 CGPA · 10.00 SGPA in Semester IV",
  ],
  [
    "July 2022",
    "Secondary Education Examination",
    "Pawan Ma Vi Parasi, Nepal",
    "3.25 GPA · Computer Science and Additional Mathematics",
  ],
];
export const milestones = [
  [
    "System Administration I & II",
    "Red Hat · RH124 and RH134, 80 credit hours",
    "Sep 2026",
  ],
  [
    "Smart India Hackathon",
    "Parul University · Internal round participant",
    "2026",
  ],
  ["Networking Basics", "Cisco Networking Academy", "Feb 2025"],
  ["Introduction to Data Science", "Cisco Networking Academy", "Jan 2025"],
  [
    "Certificate of Excellence",
    "Parul Institute · Second place in Diploma Semester I",
    "Diploma",
  ],
];
export const $ = (id) => document.getElementById(id);
export const icon = (name) =>
  '<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#' +
  name +
  '"></use></svg>';
export const badge = (name) => '<span class="badge">' + icon(name) + "</span>";
export const chips = (items) =>
  '<div class="chips">' +
  items.map((x) => "<span>" + x + "</span>").join("") +
  "</div>";
export const read = (key, fallback = null) => {
  try {
    return JSON.parse(sessionStorage.getItem("as-" + key)) ?? fallback;
  } catch {
    return fallback;
  }
};
export function save(key, data) {
  try {
    sessionStorage.setItem("as-" + key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
export async function content() {
  const response = await fetch("/portfolio.json");
  if (!response.ok) throw Error("Could not load portfolio");
  return response.json();
}
export function applyText(data) {
  document.querySelectorAll("[data-copy]").forEach((node) => {
    const text = data[node.dataset.copy];
    if (typeof text === "string" && text.trim()) node.textContent = text;
  });
}
export async function copy(button, text) {
  const original = button.innerHTML;
  try {
    await navigator.clipboard.writeText(text);
    button.innerHTML = icon("Check") + " Copied";
  } catch {
    const t = document.createElement("textarea");
    t.value = text;
    t.readOnly = true;
    button.after(t);
    t.select();
    t.onblur = () => t.remove();
    return;
  }
  button.disabled = true;
  setTimeout(() => {
    button.innerHTML = original;
    button.disabled = false;
  }, 1400);
}
