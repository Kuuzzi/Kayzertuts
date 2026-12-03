// The one edit block. Swap the href strings and nothing else.
// status: "live" renders the accent label; "pending" greys the card and lifts nothing.
// Leave href empty ("") and the card is inert until you fill it.

const TUTORIALS = [
  {
    title: "Free cookies for streaming platforms + how to use cookies",
    href: "", // <- paste link
    status: "live",
    label: "live",
  },
  {
    title: "How to create your own movie site for free",
    href: "", // <- paste link
    status: "pending",
    label: "not yet finished",
  },
  {
    title: "Free movie site to watch and download",
    href: "", // <- paste link
    status: "pending",
    label: "not yet finished",
  },
  {
    title: "How to rip files",
    href: "", // <- paste link
    status: "pending",
    label: "haven't learned yet",
  },
  {
    title: "Generate your own Netflix account + Netflix cookie checker",
    href: "", // <- paste link
    status: "pending",
    label: "haven't learned yet",
  },
];

const list = document.getElementById("tutorials");

TUTORIALS.forEach((item, i) => {
  const li = document.createElement("li");
  const hasLink = item.href.trim() !== "";
  const isPending = item.status === "pending" || !hasLink;

  const card = document.createElement(hasLink ? "a" : "div");
  card.className = "card" + (isPending ? " is-pending" : "");

  if (hasLink) {
    card.href = item.href;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.setAttribute("aria-label", item.title);
  }

  const num = document.createElement("span");
  num.className = "num";
  num.textContent = String(i + 1).padStart(2, "0");

  const body = document.createElement("span");
  body.className = "card-body";

  const title = document.createElement("span");
  title.className = "title";
  title.textContent = item.title;

  const status = document.createElement("span");
  status.className = "status " + (isPending ? "pending" : "live");
  status.textContent = isPending ? (item.label || "not yet finished") : "live";

  body.append(title, status);
  card.append(num, body);
  li.append(card);
  list.append(li);
});
