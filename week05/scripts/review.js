const reviewCountKey = "productReviewCount";
const reviewCountOutput = document.querySelector("#review-count");
const reviewStatus = document.querySelector("#review-status");
const reviewSummary = document.querySelector("#review-summary");

const productNames = {
  "fc-1888": "flux capacitor",
  "fc-2050": "power laces",
  "fs-1987": "time circuits",
  "ac-2000": "low voltage reactor",
  "jj-1969": "warp equalizer"
};

const featureNames = {
  durability: "Durability",
  "ease-of-use": "Ease of use",
  performance: "Performance",
  design: "Design"
};

const params = new URLSearchParams(window.location.search);
const productId = params.get("productName");
const rating = params.get("rating");
const installationDate = params.get("installationDate");
const isValidSubmission = Boolean(
  productNames[productId] &&
  ["1", "2", "3", "4", "5"].includes(rating) &&
  installationDate
);

if (isValidSubmission) {
  const savedCount = Number.parseInt(localStorage.getItem(reviewCountKey) ?? "0", 10);
  const nextCount = Number.isFinite(savedCount) ? savedCount + 1 : 1;
  localStorage.setItem(reviewCountKey, String(nextCount));
  reviewCountOutput.textContent = String(nextCount);

  document.querySelector("#summary-product").textContent = productNames[productId];
  document.querySelector("#summary-rating").textContent = `${rating} out of 5 stars`;
  document.querySelector("#summary-date").textContent = installationDate;

  const selectedFeatures = params.getAll("features");
  const featureList = document.querySelector("#summary-features");
  if (selectedFeatures.length > 0) {
    selectedFeatures.forEach((feature) => {
      const item = document.createElement("li");
      item.textContent = featureNames[feature] ?? "Other feature";
      featureList.appendChild(item);
    });
  } else {
    featureList.textContent = "No features selected";
  }

  const writtenReview = params.get("writtenReview")?.trim();
  if (writtenReview) {
    document.querySelector("#summary-review").textContent = writtenReview;
    document.querySelector("#written-review-row").hidden = false;
  }

  const userName = params.get("userName")?.trim();
  if (userName) {
    document.querySelector("#summary-name").textContent = userName;
    document.querySelector("#user-name-row").hidden = false;
  }

  reviewStatus.textContent = "Your review was submitted successfully.";
  reviewSummary.hidden = false;
} else {
  const savedCount = Number.parseInt(localStorage.getItem(reviewCountKey) ?? "0", 10);
  reviewCountOutput.textContent = String(Number.isFinite(savedCount) ? savedCount : 0);
  reviewStatus.textContent = "No submitted review was found. Please complete the form first.";
  reviewSummary.hidden = true;
}
