const tabButtons = document.querySelectorAll(".tab-btn");
const projectCards = document.querySelectorAll(".matrix-card");
const projectsBox = document.getElementById("projectsBox");
const emptyMsg = document.getElementById("emptyMsg");

function switchTab(category) {
  let visibleCount = 0;

  projectCards.forEach((card) => {
    if (card.dataset.category === category) {
      card.classList.remove("hidden");
      visibleCount++;
    } else {
      card.classList.add("hidden");
    }
  });

  emptyMsg.hidden = visibleCount > 0;
  projectsBox.scrollTop = 0; // Resets internal box scroll without moving the page
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    switchTab(button.dataset.category);
  });
});

// Default active tab on load
switchTab("websites");
