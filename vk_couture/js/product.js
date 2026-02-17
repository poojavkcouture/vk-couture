// ===============================
// GET PRODUCT ID FROM URL
// ===============================
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

let currentSlide = 0;

// ===============================
// FETCH PRODUCT DATA
// ===============================
fetch("products.json")
  .then(res => res.json())
  .then(data => {

    const product = data.find(p => p.id == productId);

    if (!product) {
      document.getElementById("productDetail").innerHTML =
        "<h2>Product not found</h2>";
      return;
    }

    loadProductDetails(product);

  })
  .catch(error => {
    console.error("Error loading product:", error);
  });


// ===============================
// LOAD PRODUCT DETAILS
// ===============================
function loadProductDetails(product) {

  const container = document.getElementById("productDetail");

  container.innerHTML = `
    <div class="slider">
      <button class="prev">&#10094;</button>
      <div class="slider-images"></div>
      <button class="next">&#10095;</button>
    </div>

    <div class="thumbnails"></div>

    <div class="product-info">
      <h2>${product.name}</h2>
      <p class="price">₹${product.price}</p>
      <p>${product.description}</p>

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

  loadSliderImages(product.images);

  applyProductStockLogic();
  loadRelatedProducts(product);
}


// ===============================
// LOAD SLIDER IMAGES
// ===============================
function loadSliderImages(images) {
    

  const sliderContainer = document.querySelector(".slider-images");
  const thumbnailsContainer = document.querySelector(".thumbnails");

  sliderContainer.innerHTML = "";
  thumbnailsContainer.innerHTML = "";

  images.forEach((img, index) => {

    // Main Slide
    sliderContainer.innerHTML += `
      <img src="${img}" 
           class="slide ${index === 0 ? 'active' : ''}">
    `;

    // Thumbnail
    thumbnailsContainer.innerHTML += `
      <img src="${img}" 
           class="thumb ${index === 0 ? 'active-thumb' : ''}"
           onclick="goToSlide(${index})">
    `;
  });
  setTimeout(enableImageZoom, 300);

}


// ===============================
// SHOW SLIDE
// ===============================
function showSlide(index) {

  const slides = document.querySelectorAll(".slide");
  const thumbs = document.querySelectorAll(".thumb");

  if (slides.length === 0) return;

  if (index >= slides.length) currentSlide = 0;
  else if (index < 0) currentSlide = slides.length - 1;
  else currentSlide = index;

  slides.forEach(s => s.classList.remove("active"));
  thumbs.forEach(t => t.classList.remove("active-thumb"));

  slides[currentSlide].classList.add("active");
  thumbs[currentSlide].classList.add("active-thumb");
}


// ===============================
// GO TO SPECIFIC SLIDE
// ===============================
function goToSlide(index) {
  showSlide(index);
}


// ===============================
// NEXT / PREV BUTTON EVENTS
// ===============================
document.addEventListener("click", function(e) {

  if (e.target.classList.contains("next")) {
    showSlide(currentSlide + 1);
  }

  if (e.target.classList.contains("prev")) {
    showSlide(currentSlide - 1);
  }

});

function changeQty(button, amount, price) {

  const container = button.parentElement;
  const input = container.querySelector("input");
  const totalText = document.querySelector(".total-price");

  let current = parseInt(input.value);
  current += amount;

  if (current < 1) current = 1;

  input.value = current;

  const total = current * price;
  totalText.textContent = "Total: ₹" + total;
}

function changeQty(button, amount, price) {

  const container = button.parentElement;
  const input = container.querySelector("input");
  const totalText = document.querySelector(".total-price");

  let current = parseInt(input.value);
  current += amount;

  if (current < 1) current = 1;

  input.value = current;

  const total = current * price;
  totalText.textContent = "Total: ₹" + total;
}

function loadRelatedProducts(currentProduct) {

  fetch("products.json")
    .then(res => res.json())
    .then(data => {

      const related = data.filter(p =>
        p.category === currentProduct.category &&
        p.id !== currentProduct.id
      );

      if (related.length === 0) return;

      const container = document.getElementById("productDetail");

      let relatedHTML = `
        <div class="related-section">
          <h3>Related Products</h3>
          <div class="related-grid">
      `;

      related.slice(0, 4).forEach(product => {
        relatedHTML += `
          <div class="related-card">
            <a href="product.html?id=${product.id}">
              <img src="${product.images[0]}" alt="${product.name}">
              <p>${product.name}</p>
              <p>₹${product.price}</p>
            </a>
          </div>
        `;
      });

      relatedHTML += `
          </div>
        </div>
      `;

      container.innerHTML += relatedHTML;

    });
}

function enableImageZoom() {

  const slides = document.querySelectorAll(".slide");
  const modal = document.getElementById("zoomModal");
  const zoomedImage = document.getElementById("zoomedImage");
  const closeBtn = document.querySelector(".close-zoom");

  slides.forEach(slide => {
    slide.addEventListener("click", function () {
      modal.style.display = "flex";
      zoomedImage.src = this.src;
    });
  });

  closeBtn.addEventListener("click", function () {
    modal.style.display = "none";
  });

  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
}
