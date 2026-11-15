const cartButton = document.querySelector("#cartButton");
let animationTimer;

cartButton.addEventListener("click", () => {
  // Clicking once confirms the order. Clicking again resets the demo.
  if (cartButton.classList.contains("is-added")) {
    cartButton.classList.remove("is-added");
    cartButton.setAttribute("aria-label", "Add to cart");
    return;
  }

  if (cartButton.classList.contains("is-adding")) return;

  cartButton.classList.add("is-adding");
  cartButton.setAttribute("aria-label", "Adding item to cart");

  window.clearTimeout(animationTimer);
  animationTimer = window.setTimeout(() => {
    cartButton.classList.remove("is-adding");
    cartButton.classList.add("is-added");
    cartButton.setAttribute("aria-label", "Added to cart. Click to reset demo.");
  }, 760);
});
