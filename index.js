function changeoffer() {
  const newPrice = document.getElementById("newPrice");
  const oldPrice = document.querySelector(".old-price");

  if (newPrice.textContent.includes("Rs 3000")) {
    newPrice.textContent = "Rs 2500";
    oldPrice.textContent = "Rs 5000";
  } else {
    newPrice.textContent = "Rs 3000";
    oldPrice.textContent = "Rs 6000";
  }
}
