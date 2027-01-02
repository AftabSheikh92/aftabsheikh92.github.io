import { $, icon, copy, save, read } from "./data.js";
import { respond } from "./answers.js";
const box = $("assistant"),
  launcher = $("launcher"),
  field = $("question"),
  chat = $("scroll-chat"),
  messages = $("messages");
const desktop = matchMedia("(min-width:1220px)");
let recognition, speaking, previous;
function open(focus = true) {
  box.hidden = false;
  launcher.hidden = true;
  launcher.setAttribute("aria-expanded", "true");
  document.body.classList.add("docked");
  save("chatOpen", true);
  if (focus) field.focus({ preventScroll: true });
}
function collapse() {
  box.hidden = true;
  launcher.hidden = false;
  launcher.setAttribute("aria-expanded", "false");
  document.body.classList.remove("docked");
  save("chatOpen", false);
  stopAudio();
  recognition?.abort();
  launcher.focus({ preventScroll: true });
}
function expand(flag) {
  box.classList.toggle("wide", flag);
  const label = flag ? "Shrink assistant" : "Expand assistant";
  $("expand").innerHTML = icon(flag ? "Minimize2" : "Maximize2");
  $("expand").setAttribute("aria-label", label);
  $("expand").title = label;
}
function reset() {
  stopAudio();
  recognition?.abort();
  previous = null;
  messages.replaceChildren();
  field.value = "";
  $("notice").textContent = "";
  sync();
  suggest();
}
function close() {
  collapse();
  expand(false);
  reset();
}
launcher.onclick = $("ask").onclick = () => open();
$("minimize").onclick = collapse;
$("close").onclick = close;
$("expand").onclick = () => expand(!box.classList.contains("wide"));
$("reset").onclick = () => {
  reset();
  field.focus();
};
document.addEventListener("keydown", (e) => {
  if (
    e.key === "Escape" &&
    !box.hidden &&
    !document.querySelector("dialog[open]")
  )
    collapse();
});
desktop.addEventListener("change", () => {
  if (!desktop.matches) collapse();
});
function suggest() {
  const empty = !messages.children.length;
  $("reset").hidden = empty;
  $("empty").hidden = !empty;
  const el = $("quick");
  el.replaceChildren();
  el.classList.toggle("inline", !empty);
  const questions = [
    "Tell me about Aftab",
    "Show featured projects",
    "What are his top skills?",
    empty ? "Is he available to hire?" : "How can I contact him?",
  ];
  if (empty) {
    const p = document.createElement("p");
    p.textContent = "Quick prompts";
    el.append(p);
  }
  for (const q of questions) {
    const b = document.createElement("button");
    b.textContent = q;
    b.onclick = () => ask(q);
    if (empty) b.insertAdjacentHTML("beforeend", icon("ArrowUpRight"));
    el.append(b);
  }
}
function stopAudio() {
  if (speaking) {
    speechSynthesis.cancel();
    playingDone(speaking);
  }
}
function playingDone(b) {
  if (speaking !== b) return;
  b.innerHTML = icon("Volume2") + " Play";
  speaking = null;
}
function say(b, text) {
  const active = speaking === b;
  stopAudio();
  if (active) return;
  if (!window.speechSynthesis) {
    $("notice").textContent = "Speech playback is unavailable in this browser.";
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = Number($("speed").value);
  utterance.lang = "en-US";
  speaking = b;
  b.innerHTML = icon("Square") + " Stop";
  utterance.onend = () => playingDone(b);
  utterance.onerror = (e) => {
    if (speaking === b)
      $("notice").textContent = "Speech playback could not start.";
    playingDone(b);
  };
  speechSynthesis.speak(utterance);
}
function bubble(user, reply) {
  const block = document.createElement("div");
  block.className = user ? "sent" : "reply";
  const body = document.createElement("div");
  body.className = "bubble";
  if (user) body.textContent = reply.text;
  else {
    block.innerHTML = '<span class="badge">' + icon("Bot") + "</span>";
    reply.text.split("**").forEach((part, n) => {
      let span = document.createElement(n % 2 ? "strong" : "span");
      span.textContent = part;
      body.append(span);
    });
    if (reply.href) {
      const a = document.createElement("a");
      a.href = reply.href;
      a.className = "accent";
      a.textContent = reply.label + " ↗";
      if (reply.href.startsWith("#"))
        a.onclick = () => {
          expand(false);
          if (!desktop.matches) collapse();
        };
      body.append(a);
    }
  }
  const meta = document.createElement("div");
  meta.className = "metadata";
  meta.textContent = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  if (!user) {
    const text = reply.text.replaceAll("**", "");
    const c = document.createElement("button"),
      play = document.createElement("button");
    c.innerHTML = icon("Copy") + " Copy";
    c.onclick = () =>
      copy(
        c,
        text + (reply.href ? " " + new URL(reply.href, location.href) : ""),
      );
    play.innerHTML = icon("Volume2") + " Play";
    play.onclick = () => say(play, text);
    meta.append(c, play);
  }
  block.append(body, meta);
  messages.append(block);
}
function sync() {
  field.style.height = "auto";
  field.style.height = Math.min(field.scrollHeight, 92) + "px";
  $("send").disabled = !field.value.trim();
}
function ask(q) {
  q = q.trim();
  if (!q) return;
  stopAudio();
  recognition?.abort();
  $("notice").textContent = "";
  bubble(true, { text: q });
  const answer = respond(q, previous);
  previous = answer.topic;
  bubble(false, answer);
  suggest();
  field.value = "";
  sync();
  chat.scrollTop = chat.scrollHeight;
  if (desktop.matches) field.focus({ preventScroll: true });
}
field.oninput = sync;
field.onkeydown = (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    ask(field.value);
  }
};
$("chat-form").onsubmit = (e) => {
  e.preventDefault();
  ask(field.value);
};
const mic = $("mic");
mic.title = "Speak your question";
mic.onclick = () => {
  if (recognition) {
    recognition.stop();
    return;
  }
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  const notice = $("notice");
  if (!Speech) {
    notice.textContent =
      "Voice input isn’t supported here. Type your question instead.";
    return;
  }
  stopAudio();
  const done = () => {
    mic.setAttribute("aria-label", "Start voice input");
    mic.classList.remove("listening");
    recognition = null;
    if (notice.textContent === "Listening…") notice.textContent = "";
  };
  try {
    recognition = new Speech();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.onstart = () => {
      notice.textContent = "Listening…";
      mic.classList.add("listening");
      mic.setAttribute("aria-label", "Stop voice input");
    };
    recognition.onresult = (e) => {
      field.value = e.results[0][0].transcript.slice(0, 500);
      sync();
      field.focus();
    };
    recognition.onerror = (e) => {
      if (e.error !== "aborted")
        notice.textContent =
          e.error === "not-allowed"
            ? "Microphone access is off. You can type instead."
            : "No speech detected. Try again or type your question.";
    };
    recognition.onend = done;
    recognition.start();
  } catch {
    done();
    notice.textContent =
      "Voice input is unavailable. Please type your question.";
  }
};
suggest();
if (desktop.matches && read("chatOpen", true)) open(false);
