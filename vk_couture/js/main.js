// ===============================
// GLOBAL VARIABLES
// ===============================
let productsData = [];
let currentCategory = "all";


// ===============================
// FETCH PRODUCTS FROM JSON
// ===============================
document.addEventListener("DOMContentLoaded", function () {

  fetch("products.json")
    .then(response => response.json())
    .then(data => {
      productsData = data;
      renderProducts();
    })
    .catch(error => {
      console.error("Error loading products:", error);
    });

});


// ===============================
// RENDER PRODUCTS (FILTER + SEARCH)
// ===============================
function renderProducts() {

  const container = document.querySelector(".products");
  const noResults = document.getElementById("noResults");
  const searchValue =
    document.getElementById("searchInput")?.value.toLowerCase() || "";

  container.innerHTML = "";

  let filteredProducts = productsData;

  // Filter by category
  if (currentCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      product => product.category === currentCategory
    );
  }

  // Filter by search
  if (searchValue !== "") {
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(searchValue)
    );
  }

  // Show No Results
  if (filteredProducts.length === 0) {
    if (noResults) noResults.style.display = "block";
    return;
  } else {
    if (noResults) noResults.style.display = "none";
  }

  // Display Products
  filteredProducts.forEach(product => {

    container.innerHTML += `
  <div class="product-card" data-category="${product.category}">
    <a href="product.html?id=${product.id}">
      <img src="${product.images[0]}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
    </a>
  


    <div class="quantity-selector">
      <button type="button" onclick="changeQty(this, -1, ${product.price})">-</button>
      <input type="number" value="1" min="1" readonly>
      <button type="button" onclick="changeQty(this, 1, ${product.price})">+</button>
    </div>

    <p class="total-price">Total: ₹${product.price}</p>

    <a href="#"
      class="whatsapp-btn"
      data-product="${product.name}"
      data-code="${product.code}"
      data-price="${product.price}"
      data-stock="${product.stock}">
      ${product.stock == 1 ? "Order on WhatsApp" : "Out of Stock"}
    </a>

  </div>
`;

  });

  applyStockLogic();
}


// ===============================
// CATEGORY FILTER
// ===============================
function setCategory(category, btn) {

  currentCategory = category;

  document.querySelectorAll(".category-tabs button")
    .forEach(button => button.classList.remove("active"));

  btn.classList.add("active");

  renderProducts();
}


// ===============================
// SEARCH FUNCTION
// ===============================
function searchProducts() {
  renderProducts();
}


// ===============================
// QUANTITY CHANGE + TOTAL UPDATE
// ===============================
function changeQty(button, amount, price) {

  const container = button.parentElement;
  const input = container.querySelector("input");
  const card = button.closest(".product-card");
  const totalText = card.querySelector(".total-price");

  let current = parseInt(input.value);
  current += amount;

  if (current < 1) current = 1;

  input.value = current;

  const total = current * price;
  totalText.textContent = "Total: ₹" + total;
}


// ===============================
// STOCK + WHATSAPP LOGIC
// ===============================
function applyStockLogic() {

  document.querySelectorAll(".whatsapp-btn").forEach(button => {

    const stock = Number(button.getAttribute("data-stock"));
    const card = button.closest(".product-card");
    const qtySelector = card.querySelector(".quantity-selector");
    const qtyButtons = qtySelector?.querySelectorAll("button");
    const qtyInput = qtySelector?.querySelector("input");

    if (stock === 0) {

      // Disable WhatsApp button
      button.textContent = "Out of Stock";
      button.classList.add("disabled");
      button.style.background = "grey";
      button.style.pointerEvents = "none";

      // Disable quantity selector
      if (qtyButtons) qtyButtons.forEach(btn => btn.disabled = true);
      if (qtyInput) qtyInput.disabled = true;

      // Add Out of Stock badge
      if (!card.querySelector(".stock-badge")) {
        const badge = document.createElement("span");
        badge.textContent = "Out of Stock";
        badge.classList.add("stock-badge");
        card.style.position = "relative";
        card.appendChild(badge);
      }

    } else {

      // WhatsApp click event
      button.addEventListener("click", function (e) {
        e.preventDefault();

        const product = this.getAttribute("data-product");
        const code = this.getAttribute("data-code");
        const price = Number(this.getAttribute("data-price"));
        const qty = qtyInput ? Number(qtyInput.value) : 1;
        const total = price * qty;

        const message = encodeURIComponent(
`Hello VK_.couture,
I want to order:

Product: ${product}
Code: ${code}
Price: ₹${price}
Quantity: ${qty}
Total: ₹${total}`
        );

        const phoneNumber = "919916460090";
        const url = `https://wa.me/${phoneNumber}?text=${message}`;

        window.open(url, "_blank");
      });

    }

  });

}

// ===============================
// PRODUCT IMAGE SLIDER
// ===============================

let currentSlide = 0;
let sliderImages = [];

function loadProductDetails() {

  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get("id"));

  const product = productsData.find(p => p.id === productId);
  if (!product) return;

  // Load images
  sliderImages = product.images;
  const sliderContainer = document.querySelector(".slider-images");
  const thumbnailsContainer = document.querySelector(".thumbnails");

  sliderContainer.innerHTML = "";
  thumbnailsContainer.innerHTML = "";

  sliderImages.forEach((img, index) => {

    sliderContainer.innerHTML += `
      <img src="${img}" class="slide ${index === 0 ? 'active' : ''}">
    `;

    thumbnailsContainer.innerHTML += `
      <img src="${img}" class="thumb ${index === 0 ? 'active-thumb' : ''}" 
           onclick="goToSlide(${index})">
    `;
  });

  showSlide(0);

  // Fill other details
  document.getElementById("productName").textContent = product.name;
  document.getElementById("productPrice").textContent = "₹" + product.price;
  document.getElementById("productDesc").textContent = product.description;
}

function showSlide(index) {

  const slides = document.querySelectorAll(".slide");
  const thumbs = document.querySelectorAll(".thumb");

  if (index >= slides.length) currentSlide = 0;
  else if (index < 0) currentSlide = slides.length - 1;
  else currentSlide = index;

  slides.forEach(s => s.classList.remove("active"));
  thumbs.forEach(t => t.classList.remove("active-thumb"));

  slides[currentSlide].classList.add("active");
  thumbs[currentSlide].classList.add("active-thumb");
}

function goToSlide(index) {
  showSlide(index);
}

document.addEventListener("click", function(e) {

  if (e.target.classList.contains("next")) {
    showSlide(currentSlide + 1);
  }

  if (e.target.classList.contains("prev")) {
    showSlide(currentSlide - 1);
  }

});
