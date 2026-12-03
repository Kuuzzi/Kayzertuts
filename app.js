// The one edit block. Swap href and status per card; nothing else changes.
// status: "live" -> accent tag, hover-lift, opens in new tab
//         "pending" -> dashed grey tag, inert, no hover
// href:   "" -> card renders inert even if status says live

const TUTORIALS = [
  {
    title: "Free cookies for streaming platforms",
    sub: "plus how to use them",
    href: "",            // <- paste link
    status: "live",
    tag: "live",
  },
  {
    title: "How to create your own movie site",
    sub: "for free — build, host, wire",
    href: "",            // <- paste link
    status: "pending",
    tag: "pending",
  },
  {
    title: "Free movie site to watch and download",
    sub: "the shelf, without the build",
    href: "",            // <- paste link
    status: "pending",
    tag: "pending",
  },
  {
    title: "How to rip files",
    sub: "disc, stream, archive",
    href: "",            // <- paste link
    status: "pending",
    tag: "pending",
  },
  {
    title: "Generate your own Netflix account",
    sub: "plus a Netflix cookie checker",
    href: "",            // <- paste link
    status: "pending",
    tag: "pending",
  },
];

const list = document.getElementById("tutorials");

const frag = document.createDocumentFragment();

TUTORIALS.forEach((item, i) => {
  const hasLink = item.href.trim() !== "";
  const isPending = item.status === "pending" || !hasLink;

  const li = document.createElement("li");

  const card = document.createElement(hasLink ? "a" : "div");
  card.className = "card" + (isPending ? " is-pending" : "");

  if (hasLink) {
    card.href = item.href;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.setAttribute("aria-label", `${item.title}. ${item.sub}. opens in a new tab`);
  } else {
    card.setAttribute("aria-disabled", "true");
    card.setAttribute("role", "link");
    card.setAttribute("aria-label", `${item.title}. ${item.sub}. not yet available`);
  }

  const num = document.createElement("span");
  num.className = "num";
  num.textContent = String(i + 1).padStart(2, "0");

  const body = document.createElement("span");
  body.className = "card-body";

  const title = document.createElement("span");
  title.className = "title";
  title.textContent = item.title;

  const sub = document.createElement("span");
  sub.className = "sub";
  sub.textContent = item.sub;

  body.append(title, sub);

  const tag = document.createElement("span");
  tag.className = "tag " + (isPending ? "pending" : "live");
  tag.textContent = isPending ? (item.tag || "pending") : "live";

  const arrow = document.createElement("span");
  arrow.className = "arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "→";

  card.append(num, body, tag, arrow);
  li.append(card);
  frag.append(li);
});

list.append(frag);
