// Count the plant cards displayed on the current page.
document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".info-card");
  const cardCount = document.getElementById("cardCount");

  if (cardCount) {
    cardCount.textContent = cards.length;
  }

  // Simple contact form message.
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      formMessage.textContent = "Thank you! Your message has been received.";
      contactForm.reset();
    });
  }
});

function addToCart() {
  let count = Number(localStorage.getItem("bloomingCart") || 0);
  count += 1;
  localStorage.setItem("bloomingCart", count);
  const countBadge = document.getElementById("cartCount");
  const message = document.getElementById("cartMessage");
  if (countBadge) countBadge.textContent = count;
  if (message) message.textContent = "Added to your demo cart!";
}
function updateCartCount() {
  const countBadge = document.getElementById("cartCount");
  if (countBadge) countBadge.textContent = localStorage.getItem("bloomingCart") || 0;
}
updateCartCount();
