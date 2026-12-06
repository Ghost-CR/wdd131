const itineraryStops = [
  {
    id: "historic-center",
    name: "Historic Center",
    area: "History & architecture",
    description: "Plazas, heritage, and museums"
  },
  {
    id: "miraflores",
    name: "Miraflores",
    area: "Coast & city life",
    description: "Ocean views and clifftop walks"
  },
  {
    id: "barranco",
    name: "Barranco",
    area: "Arts & culture",
    description: "Creative streets and landmarks"
  },
  {
    id: "food-stop",
    name: "A local food stop",
    area: "Food & culture",
    description: "Try a Lima dish that is new to you"
  }
];

const plannerForm = document.querySelector("#itinerary-form");
const stopOptions = document.querySelector("#stop-options");
const savedPlansContainer = document.querySelector("#saved-plans");
const formMessage = document.querySelector("#form-message");
const savedStatus = document.querySelector("#saved-status");
const clearPlansButton = document.querySelector("#clear-plans");
const storageKey = "owlStatueLimaPlans";

function escapeHtml(value) {
  const replacements = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  };

  return String(value).replace(/[&<>"']/g, (character) => replacements[character]);
}

function loadSavedPlans() {
  try {
    const storedValue = localStorage.getItem(storageKey);
    const parsedValue = storedValue ? JSON.parse(storedValue) : [];
    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch {
    return [];
  }
}

let savedPlans = loadSavedPlans();

function renderStopOptions() {
  if (!stopOptions) {
    return;
  }

  stopOptions.innerHTML = itineraryStops.map((stop) => `
    <label class="stop-option" for="stop-${stop.id}">
      <input id="stop-${stop.id}" name="stops" type="checkbox" value="${stop.id}">
      <span><strong>${stop.name}</strong><small>${stop.description}</small></span>
    </label>
  `).join("");
}

function savePlans() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(savedPlans));
    return true;
  } catch {
    if (savedStatus) {
      savedStatus.textContent = `This browser could not save your itinerary. Check its storage settings and try again.`;
    }
    return false;
  }
}

function renderSavedPlans() {
  if (!savedPlansContainer) {
    return;
  }

  clearPlansButton.disabled = savedPlans.length === 0;

  if (savedPlans.length === 0) {
    savedPlansContainer.innerHTML = `<p class="empty-plans">Your saved itinerary is empty. Add a day and a few places to get started.</p>`;
    savedStatus.textContent = `No saved plans yet.`;
    return;
  }

  savedPlansContainer.innerHTML = savedPlans.map((plan) => {
    const selectedStops = itineraryStops.filter((stop) => plan.stopIds.includes(stop.id));
    const stopList = selectedStops.map((stop) => `<li>${escapeHtml(stop.name)} <span>— ${escapeHtml(stop.area)}</span></li>`).join("");
    const note = plan.note ? `<p class="plan-note"><strong>Note:</strong> ${escapeHtml(plan.note)}</p>` : "";

    return `
      <article class="saved-plan">
        <header>
          <div>
            <p class="card-kicker">Your plan</p>
            <h3>${escapeHtml(plan.day)}</h3>
          </div>
          <button class="remove-plan" type="button" data-remove-plan data-plan-id="${escapeHtml(plan.id)}" aria-label="Remove the ${escapeHtml(plan.day)} itinerary item">Remove</button>
        </header>
        <ul>${stopList}</ul>
        ${note}
      </article>
    `;
  }).join("");

  savedStatus.textContent = `You have ${savedPlans.length} saved ${savedPlans.length === 1 ? "plan" : "plans"}.`;
}

function createPlanId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

plannerForm.addEventListener("invalid", (event) => {
  if (event.target.id === "trip-day") {
    formMessage.textContent = `Choose a day for this itinerary item.`;
  }
}, true);

plannerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(plannerForm);
  const day = String(formData.get("tripDay") || "");
  const selectedStopIds = formData.getAll("stops").map((stopId) => String(stopId));
  const note = String(formData.get("tripNote") || "").trim();

  if (!day) {
    formMessage.textContent = `Choose a day for this itinerary item.`;
    document.querySelector("#trip-day").focus();
    return;
  }

  if (selectedStopIds.length === 0) {
    formMessage.textContent = `Choose at least one place or food stop.`;
    stopOptions.querySelector("input")?.focus();
    return;
  }

  savedPlans.push({
    id: createPlanId(),
    day,
    stopIds: selectedStopIds,
    note
  });

  if (!savePlans()) {
    savedPlans.pop();
    return;
  }

  renderSavedPlans();
  formMessage.textContent = `Your ${day} plan has been saved on this device.`;
  plannerForm.reset();
  document.querySelector("#trip-day").focus();
});

savedPlansContainer.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-plan]");

  if (!removeButton) {
    return;
  }

  const planId = removeButton.dataset.planId;
  const planToRemove = savedPlans.find((plan) => plan.id === planId);

  if (!planToRemove) {
    return;
  }

  savedPlans = savedPlans.filter((plan) => plan.id !== planId);
  if (savePlans()) {
    renderSavedPlans();
    savedStatus.textContent = `The ${planToRemove.day} plan was removed.`;
  }
});

clearPlansButton.addEventListener("click", () => {
  if (savedPlans.length === 0) {
    return;
  }

  savedPlans = [];
  if (savePlans()) {
    renderSavedPlans();
    formMessage.textContent = `All saved itinerary items have been cleared.`;
  }
});

renderStopOptions();
renderSavedPlans();
