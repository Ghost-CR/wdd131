const yearTarget = document.querySelector("#current-year");
const fontStylesheet = document.querySelector("[data-font-stylesheet]");

if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

if (fontStylesheet) {
  fontStylesheet.media = "all";
}
