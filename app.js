const cards = [...document.querySelectorAll(".file-card")];
const searchInput = document.querySelector("#searchInput");
const emptyState = document.querySelector("#emptyState");
const resultCount = document.querySelector("#resultCount");
const toast = document.querySelector("#toast");
let activeFilter = "all";

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function updateLibrary() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const matchesText = card.dataset.name.toLowerCase().includes(query);
    const matchesFilter = activeFilter === "all" || (activeFilter === "recent" && card.dataset.recent === "true");
    const matchesCategory = ["work", "learning", "personal"].includes(activeFilter) ? card.dataset.category === activeFilter : true;
    const shouldShow = matchesText && matchesFilter && matchesCategory;
    card.hidden = !shouldShow;
    if (shouldShow) visible += 1;
  });
  resultCount.textContent = `${visible} shown`;
  emptyState.hidden = visible !== 0;
}

document.querySelector("#uploadButton").addEventListener("click", () => document.querySelector("#fileInput").click());
document.querySelector("#fileInput").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (file) showToast(`${file.name} is ready to add to your library.`);
});
searchInput.addEventListener("input", updateLibrary);

document.querySelectorAll(".filter-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelector(".filter-tab.active").classList.remove("active");
    tab.classList.add("active");
    activeFilter = tab.dataset.filter;
    updateLibrary();
  });
});

document.querySelectorAll(".favorite").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("selected");
    button.textContent = button.classList.contains("selected") ? "♥" : "♡";
    showToast(button.classList.contains("selected") ? "Added to favorites." : "Removed from favorites.");
  });
});

document.querySelectorAll(".file-card").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest(".favorite")) return;
    showToast(`Opening ${card.dataset.name}`);
  });
});

document.querySelector(".add-collection").addEventListener("click", () => showToast("Collection creation is coming soon."));
document.querySelector("#sortButton").addEventListener("click", () => showToast("Files are sorted by recently added."));
updateLibrary();
