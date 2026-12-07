// Part B: Select the page elements used by the controls.
const pageTitle = document.querySelector("#pageTitle");
const note = document.querySelector("#note");
const noteButton = document.querySelector("#noteBtn");
const themeButton = document.querySelector("#themeBtn");
const htmlElement = document.documentElement;

pageTitle.textContent = "Alrick's Campus Cafe";

// Toggle the welcome note and update the button's text and accessibility state.
function toggleNote() {
  const isHidden = note.classList.toggle("d-none");

  if (isHidden) {
    noteButton.textContent = "Show note";
    noteButton.setAttribute("aria-expanded", "false");
  } else {
    noteButton.textContent = "Hide note";
    noteButton.setAttribute("aria-expanded", "true");
  }
}

// Switch the page theme and update the theme button's text and pressed state.
function toggleTheme() {
  const currentTheme = htmlElement.getAttribute("data-bs-theme");

  if (currentTheme === "light") {
    htmlElement.setAttribute("data-bs-theme", "dark");
    themeButton.textContent = "Light mode";
    themeButton.setAttribute("aria-pressed", "true");
  } else {
    htmlElement.setAttribute("data-bs-theme", "light");
    themeButton.textContent = "Dark mode";
    themeButton.setAttribute("aria-pressed", "false");
  }
}

noteButton.addEventListener("click", toggleNote);
themeButton.addEventListener("click", toggleTheme);
// Part C: Select the menu container and the two count elements.
const tourList = document.querySelector("#tourList");
const count = document.querySelector("#count");
const savedCount = document.querySelector("#savedCount");

// Return the price wording required by the assignment.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  }

  if (price < 5) {
    return "Under $5";
  }

  return `$${price}`;
}

// Build the HTML for one responsive menu card.
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5">${item.title}</h2>
          <p>${item.category}</p>
          <p>${priceLabel(item.price)}</p>
          <button
            type="button"
            class="btn-solid theme-primary save-btn"
            data-id="${item.id}"
            aria-pressed="false"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  `;
}

// Update the visible saved total and the screen-reader status message.
function updateCounts() {
  const savedButtons = tourList.querySelectorAll(
    '.save-btn[aria-pressed="true"]'
  );

  savedCount.textContent = savedButtons.length;
  count.textContent =
    `${items.length} menu items. ${savedButtons.length} saved.`;
}

// Generate the menu directly from the data array.
tourList.innerHTML = items.map(cardHTML).join("");
updateCounts();
// Handle Save button clicks through one listener on the menu container.
function toggleSavedItem(event) {
  const saveButton = event.target.closest(".save-btn");

  if (!saveButton) {
    return;
  }

  const card = saveButton.closest(".card");
  const isSaved = card.classList.toggle("is-saved");

  if (isSaved) {
    saveButton.textContent = "Saved";
    saveButton.setAttribute("aria-pressed", "true");
  } else {
    saveButton.textContent = "Save";
    saveButton.setAttribute("aria-pressed", "false");
  }

  updateCounts();
}

tourList.addEventListener("click", toggleSavedItem);