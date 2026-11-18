const cards = [...document.querySelectorAll(".tool-card")];
const search = document.querySelector("#toolSearch");
const emptyState = document.querySelector("#emptyState");
const toolCount = document.querySelector("#toolCount");
const toast = document.querySelector("#toast");
let activeCategory = "all";

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2200);
}

function filterTools() {
  const query = search.value.toLowerCase().trim();
  let visible = 0;
  cards.forEach((card) => {
    const matchesText = card.dataset.name.toLowerCase().includes(query);
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const visibleCard = matchesText && matchesCategory;
    card.hidden = !visibleCard;
    if (visibleCard) visible += 1;
  });
  toolCount.textContent = `${visible} tool${visible === 1 ? "" : "s"}`;
  emptyState.hidden = visible !== 0;
}

search.addEventListener("input", filterTools);
document.querySelectorAll(".category").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".category.active").classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    filterTools();
  });
});
document.querySelectorAll("[data-search]").forEach((button) => {
  button.addEventListener("click", () => {
    search.value = button.dataset.search;
    filterTools();
    document.querySelector("#tools").scrollIntoView({ behavior: "smooth" });
  });
});
document.querySelectorAll(".tool-card, .recent-card").forEach((card) => {
  card.addEventListener("click", () => showToast(`${card.dataset.name || card.dataset.tool} is ready to use.`));
});
document.querySelector("#themeButton").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  showToast(document.body.classList.contains("dark") ? "Dark mode on." : "Light mode on.");
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    search.focus();
  }
});
filterTools();
