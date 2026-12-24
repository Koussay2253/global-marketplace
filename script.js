
document.addEventListener("DOMContentLoaded", function () {

  const searchInput = document.querySelector(".search input");
  const searchButton = document.querySelector(".search button");
  const products = document.querySelectorAll(".product");

  // Search products
  function searchProducts() {
    const searchText = searchInput.value.toLowerCase();

    products.forEach(function (product) {
      const productName = product.querySelector("h3").textContent.toLowerCase();

      product.style.display = productName.includes(searchText)
        ? "block"
        : "none";
    });
  }

  searchButton.addEventListener("click", searchProducts);

  searchInput.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
      searchProducts();
    }
  });

  // Shopping cart
  let cart = [];

  const buyButtons = document.querySelectorAll(".product button");

  buyButtons.forEach(function (button) {
    button.addEventListener("click", function () {

      const product = button.closest(".product");
      const name = product.querySelector("h3").textContent;
      const price = product.querySelector("p").textContent;

      cart.push({ name: name, price: price });

      alert(
        name + " added to cart!\n" +
        "Total items: " + cart.length
      );

    });
  });

});
