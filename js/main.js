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