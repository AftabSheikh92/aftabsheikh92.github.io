import { github, linkedIn } from "./data.js";
// A small local retrieval model. Compare a visitor's question with example
// questions by inverse document frequency and cosine similarity.
const cards = {
  hello: [
    "hello|hi|hey|good morning|namaste|greetings|how are you|hey there",
    "Hello! I’m **Aftab Sheikh’s portfolio assistant**. I can walk you through his projects, skills and education, or help you get in touch.",
  ],
  about: [
    "who is aftab|about aftab sheikh|tell me about him|hi tell me about aftab|bio|background|profile|introduction|introduce yourself|who are you|what does he do|interests",
    "**Aftab Sheikh** studies Computer Science and Engineering at Parul University in Vadodara. He specializes in AI and machine learning and builds tools for voice notes, product search and connected devices.",
    "About Aftab",
    "#about",
  ],
  projects: [
    "projects|featured projects|work|portfolio|apps|what has he built|what did he make|show demos|examples|what is he building",
    "Aftab’s featured project is **SANU AI Pendant**, a voice notes and reminders app. He also built **AdHunt India** for shopping searches and **WifiSpeed** for macOS. His LeetCode repository pairs C++ with Python automation.",
    "View all projects",
    "#projects",
  ],
  sanu: [
    "sanu|ai pendant|sanu ai pendant|voice notes|speech recognition|bluetooth|iot|reminders|memory|current project|connected devices|what is sanu",
    "**SANU AI Pendant** saves voice or typed notes and reminders locally. It uses JavaScript, Web Speech and Web Bluetooth. You can type a note if speech recognition is unavailable.",
    "Try SANU",
    "https://aftabsheikh92.github.io/sanu-ai-pendant/",
  ],
  adhunt: [
    "adhunt|adhunt india|ads|shopping|search products|sellers|google listings|ad hunt",
    "**AdHunt India** lets shoppers compare Google India listings with active Facebook and Instagram ads in one place. It uses JavaScript and a search service on Vercel.",
    "Try AdHunt",
    "https://adhunt-india.vercel.app/",
  ],
  wifi: [
    "wifi|wifispeed|macos|swift|speed|internet|bandwidth|menu bar|mac app",
    "**WifiSpeed** is a native Swift utility for the macOS menu bar. It shows download and upload speeds as they change.",
    "View WifiSpeed",
    github + "/wifi-speed",
  ],
  leetcode: [
    "leetcode|algorithms|coding practice|problem solving|data structures|cpp solutions|dsa|competitive programming",
    "Aftab publishes accepted **C++ solutions** organized by problem number and difficulty. A Python script imports submissions and updates the index.",
    "Browse solutions",
    github + "/leetcode-solutions",
  ],
  blog: [
    "blog|binary search|articles|notes|stack problems|linked lists|parentheses",
    "Aftab’s short notes explain how to match brackets with a stack, merge two sorted linked lists and search a sorted array. Each one links to the implementation.",
    "Read the notes",
    "#blog",
  ],
  skills: [
    "skills|top skills|tech stack|technology|technologies|tools|languages|frameworks|python|java|javascript|c++|html|css|programming|coding|strengths|what does he know",
    "Aftab uses **JavaScript** for web interfaces, **C++** for algorithms, **Python** for automation and **Swift** for macOS. He also works with Java, HTML, CSS, Git, Linux, Web Speech and Web Bluetooth.",
    "Explore skills",
    "#skills",
  ],
  education: [
    "education|academic journey|college|university|school|degree|studies|where does he study|parul|btech|diploma|background education|qualification|student",
    "Aftab earned a **Diploma in Computer Engineering** at Parul University in 2025. He’s now pursuing a B.Tech in Computer Science and Engineering there, specializing in AI and machine learning.",
    "View education",
    "#education",
  ],
  grades: [
    "cgpa|grades|gpa|scores|marks|sgpa|academic record|results",
    "His **B.Tech CGPA was 8.66** through Semester II. He finished his diploma with a 9.67 CGPA and earned a 10.00 SGPA in Semester IV.",
    "Education details",
    "#education",
  ],
  ai: [
    "machine learning|ai|ml|ai ml|artificial intelligence|specialization|focus|data science",
    "Aftab’s B.Tech specialization is **Artificial Intelligence and Machine Learning**. He completed Cisco’s Introduction to Data Science course and explores speech recognition in SANU.",
    "See his studies",
    "#education",
  ],
  achievements: [
    "training|milestones|awards|achievements|recognition|certificate|certifications|hackathon|red hat|linux|cisco|networking",
    "Aftab attended **80 credit hours of Red Hat Linux training**, completed two Cisco courses and participated in his university’s Smart India Hackathon round. He also earned a Certificate of Excellence for placing second in his first diploma semester.",
    "View milestones",
    "#achievements",
  ],
  contact: [
    "contact|connect|reach him|email|linkedin|message|phone|how can i contact him|social links|get in touch",
    "Email Aftab at **aftabsheikhraj92@gmail.com** or send him a message on **LinkedIn**. His contact page also links to GitHub, Instagram, Facebook and X.",
    "View contact links",
    "#contact",
  ],
  instagram: [
    "instagram|insta|ig",
    "Aftab’s Instagram handle is **@sheikhmdaftab**.",
    "Open Instagram",
    "https://www.instagram.com/sheikhmdaftab/",
  ],
  facebook: [
    "facebook|fb",
    "Use Aftab’s shared Facebook link to visit his profile.",
    "Open Facebook",
    "https://www.facebook.com/share/1XMKxEtVj2/",
  ],
  twitter: [
    "twitter|x",
    "Find Aftab on X at **@sheikhraj92**.",
    "Open X",
    "https://x.com/sheikhraj92",
  ],
  hire: [
    "availability|available|hire|internships|recruit|opportunities|jobs|collaboration|freelance|work together|experience",
    "For an internship, role or collaboration, send Aftab a short description and timeline on **LinkedIn**. He can confirm his availability directly.",
    "Message Aftab",
    linkedIn,
  ],
  resume: [
    "resume|cv|download|pdf|curriculum vitae",
    "Aftab’s **resume** includes his skills, education, projects and training. Use Download Resume at the top of the page for the PDF.",
    "Open resume",
    "/resume/",
  ],
  github: [
    "github|source|repository|repos|repositories|source code|open source",
    "Aftab publishes his code as **AftabSheikh92** on GitHub. His repositories include SANU, AdHunt India, WifiSpeed and LeetCode Solutions.",
    "Open GitHub",
    github,
  ],
  location: [
    "location|where is he from|based|where does he live|city|country|vadodara|india|nepal",
    "Aftab studies in **Vadodara, India**, at Parul University. He completed his secondary education in Nepal.",
    "Academic journey",
    "#education",
  ],
  thanks: [
    "thanks|thank you|bye|goodbye",
    "You’re welcome! You can come back anytime to explore Aftab’s work.",
  ],
};
const ignore = new Set(
  "a an the how where who why when from him his is in on this i me can you do did does want could of to show tell what please give and he it has are for about".split(
    " ",
  ),
);
function terms(text) {
  return [
    ...new Set(
      (
        text
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase()
          .replace(/b\.tech/g, "btech")
          .match(/[a-z0-9+]+/g) || []
      )
        .filter((t) => !ignore.has(t))
        .map((t) => (t.length > 4 ? t.replace(/s$/, "") : t)),
    ),
  ];
}
const examples = Object.entries(cards).flatMap(([key, card]) =>
  card[0].split("|").map((x) => ({ key, words: terms(x) })),
);
const vocab = new Set(examples.flatMap((e) => e.words));
const weight = new Map(
  [...vocab].map((w) => [
    w,
    Math.log(
      1 +
        examples.length /
          (1 + examples.filter((e) => e.words.includes(w)).length),
    ) ** 2,
  ]),
);
const length = (words) =>
  Math.sqrt(words.reduce((n, w) => n + weight.get(w), 0));
export function respond(text, previous) {
  let words = terms(text);
  if (/where is he from/i.test(text)) words = ["location"];
  if (/tell me about him|who is he/i.test(text)) words = ["aftab"];
  const follow = ["sanu", "wifi", "adhunt", "leetcode"].includes(previous);
  const key = follow && /\b(it|this|its|that|more)\b/i.test(text);
  if (key && /\b(code|repo|source|github)\b/i.test(text)) {
    const repo = {
      sanu: "sanu-ai-pendant",
      wifi: "wifi-speed",
      adhunt: "adhunt-india",
      leetcode: "leetcode-solutions",
    }[previous];
    return {
      topic: previous,
      text:
        "You can see the implementation and setup instructions in **" +
        repo +
        "** on GitHub.",
      label: "View source",
      href: github + "/" + repo,
    };
  }
  if (key && /more|how|stack|language|demo|work|built|use/i.test(text))
    words = [previous];
  words = words.filter((w) => vocab.has(w));
  let best = 0,
    topic = "";
  for (const e of examples) {
    const score =
      e.words.reduce(
        (sum, w) => sum + (words.includes(w) ? weight.get(w) : 0),
        0,
      ) / (length(words) * length(e.words) || 1);
    const bias = ["hello", "about", "thanks"].includes(e.key) ? 0.72 : 1;
    if (score * bias > best) {
      best = score * bias;
      topic = e.key;
    }
  }
  if (best < 0.3)
    return {
      text: "I couldn’t find that in Aftab’s portfolio. Try asking about **SANU**, his education or a specific skill, or contact him directly.",
      label: "Contact Aftab",
      href: "#contact",
    };
  const [, answer, label, href] = cards[topic];
  return { topic, text: answer, label, href };
}
