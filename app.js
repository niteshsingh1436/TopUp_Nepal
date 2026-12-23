const orderForm = document.querySelector("#order-form");
const formError = document.querySelector("#form-error");

document.querySelector("#year").textContent = new Date().getFullYear();

orderForm.addEventListener("change", () => {
  formError.hidden = true;
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const selectedPackage = orderForm.querySelector('input[name="package"]:checked');
  if (!selectedPackage) {
    formError.hidden = false;
    return;
  }

  const playerId = orderForm.elements.playerId.value.trim();
  const message = [
    "Hi TopUp Nepal! I'd like to order Free Fire diamonds.",
    `Package: ${selectedPackage.value}`,
    `Player ID: ${playerId}`,
    "Please confirm today's price and payment details.",
  ].join("\n");

  const whatsappUrl = `https://wa.me/9779745843244?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
