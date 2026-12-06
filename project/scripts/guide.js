const destinationGrid = document.querySelector("#destination-grid");
const filterButtons = document.querySelectorAll("[data-filter]");
const filterStatus = document.querySelector("#filter-status");

function createDestinationCard(place) {
  const highlightItems = place.highlights.map((highlight) => `<li>${highlight}</li>`).join("");

  return `
    <article class="destination-card guide-card" id="${place.id}">
      <img src="${place.image}" srcset="${place.srcset}" sizes="${place.sizes}" alt="${place.imageAlt}" width="${place.width}" height="${place.height}" loading="lazy" decoding="async">
      <div class="card-copy">
        <p class="card-kicker">${place.categoryLabel}</p>
        <h3>${place.name}</h3>
        <p>${place.summary}</p>
        <ul class="guide-highlights">${highlightItems}</ul>
        <a class="text-link" href="${place.sourceUrl}" target="_blank" rel="noopener noreferrer">Check the travel source <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  `;
}

function renderDestinations(places) {
  if (!destinationGrid) {
    return;
  }

  destinationGrid.innerHTML = places.map((place) => createDestinationCard(place)).join("");
}

function filterDestinations(filterName) {
  const matchingPlaces = filterName === "all"
    ? limaPlaces
    : limaPlaces.filter((place) => place.area === filterName);

  renderDestinations(matchingPlaces);

  const activeButton = Array.from(filterButtons).find((button) => button.dataset.filter === filterName);
  const label = activeButton ? activeButton.textContent.trim() : "All areas";

  if (filterStatus) {
    filterStatus.textContent = `Showing ${matchingPlaces.length} ${matchingPlaces.length === 1 ? "area" : "areas"}: ${label}.`;
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    filterDestinations(button.dataset.filter);
  });
});

renderDestinations(limaPlaces);
if (filterStatus) {
  filterStatus.textContent = `Showing all ${limaPlaces.length} areas.`;
}
