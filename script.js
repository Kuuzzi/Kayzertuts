/* ── EDIT ME: swap every "#" for the real shortlink / telegram invite ── */
const TUTORIALS = [
  {
    title: "Cookie Handling Basics",
    desc: "What cookies actually are, how a session rides on them, and how to pull, read and reuse them in a script — from the set-cookie header to the jar file.",
    telegram: "https://t.me/kayzerprems",          
    link: "https://xl.gl/cv1xhF3",              
    tag: "web / session"
  },
  {
    title: "Cookie Checker — Python Build (MAINTENANCE)",
    desc: "A small Python tool that takes a cookie string, validates it against a target, and reports live or dead. Reads from a file, writes a clean result table.",
    telegram: "https://t.me/kayzerprems",
    link: "#",
    tag: "python / tooling"
  },
  {
    title: "Spin Up a Movie Site, Free ",
    desc: "A full HTML, CSS and JS walkthrough — layout, player embed, search, and a static deploy that costs nothing. No framework, no build step.",
    telegram: "https://t.me/kayzerprems",
    link: "https://xl.gl/dT1Ul",
    tag: "html / deploy"
  },
  {
    title: "The Free Movie Site Itself",
    desc: "The finished template from the guide, hosted and ready to fork. Structure, styling and the player wiring are all included.",
    telegram: "https://t.me/kayzerprems",
    link: "https://kayzermov.vercel.app/",
    tag: "template / ready"
  },
  {
    title: "Movie Downloads — Where to Pull (MAINTENANCE)",
    desc: "A roundup of download sources with notes on format, quality and what each one actually returns. Ranked, not paid.",
    telegram: "https://t.me/kayzerprems",
    link: "#",
    tag: "media / sources"
  },
  {
    title: "Sourcing Cookies — Where They Come From",
    desc: "How cookie lists are gathered and traded, what the fields mean, and how to tell a fresh one from a dead one before you waste time on it.",
    telegram: "https://t.me/kayzerprems",
    link: "#",
    tag: "web / sourcing"
  },
  {
    title: "AI Jailbreak — The Method (MAINTENANCE)",
    desc: "How prompt jailbreaks work in practice: role framing, context layering, and the guardrail edges worth testing. Concept and technique, not a magic string.",
    telegram: "https://t.me/kayzerprems",
    link: "#",
    tag: "ai / method"
  },
  {
    title: "Jailbreak Prompt Pack(MAINTENANCE)",
    desc: "A working set of prompt structures you can copy, adapt and chain. Each one annotated with what it does and where it breaks.",
    telegram: "https://t.me/kayzerprems",
    link: "#",
    tag: "ai / prompts"
  },
  {
    title: "Modded APKs — Downloads (MAINTENANCE)",
    desc: "Where to grab modded builds, how to verify the signature before installing, and the checks that stop a repack from owning your phone.",
    telegram: "https://t.me/kayzerprems",
    link: "#",
    tag: "android / apk"
  }
];

const grid   = document.getElementById("grid");
const modal  = document.getElementById("modal");
const mTitle = document.getElementById("modalTitle");
const mDesc  = document.getElementById("modalDesc");
const mTg    = document.getElementById("modalTelegram");
const mLink  = document.getElementById("modalLink");
const closeBtn = document.getElementById("closeBtn");

/* build cards */
TUTORIALS.forEach((t, i) => {
  const card = document.createElement("button");
  card.className = "card";
  card.type = "button";
  card.innerHTML = `
    <div class="idx">[ ${String(i + 1).padStart(2, "0")} ] ${t.tag}</div>
    <h3>${t.title}</h3>
    <p>${t.desc}</p>
    <div class="arrow">open &rarr;</div>
  `;
  card.addEventListener("click", () => openModal(t));
  grid.appendChild(card);
});

let lastFocused = null;

function openModal(t) {
  lastFocused = document.activeElement;
  mTitle.textContent = t.title;
  mDesc.textContent  = t.desc;
  mTg.href           = t.telegram;
  mLink.href         = t.link;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  closeBtn.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});
