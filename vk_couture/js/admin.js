let products = JSON.parse(localStorage.getItem("products")) || [];
let editIndex = -1;

function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
  displayProducts();
}

function previewImage() {
  const imagePath = document.getElementById("image").value;
  const preview = document.getElementById("imagePreview");

  if (imagePath.trim() !== "") {
    preview.src = imagePath;
    preview.style.display = "block";
  } else {
    preview.style.display = "none";
  }
}

function addProduct() {

  const id = document.getElementById("id").value.trim();
  const name = document.getElementById("name").value.trim();
  const code = document.getElementById("code").value.trim();
  const price = document.getElementById("price").value.trim();
  const image = document.getElementById("image").value.trim();
  const category = document.getElementById("category").value;
  const stock = document.getElementById("stock").value;
  const description = document.getElementById("description").value.trim();

  // ✅ VALIDATION
  if ( !id || !name || !code || !price || !image || !category || !stock || !description ) {
    alert("Please fill all fields ⚠️");
    return;
  }

  const product = { id, name, code, price, image, category, stock, description };

  if (editIndex === -1) {
    products.push(product);
    alert("Product Added ✅");
  } else {
    products[editIndex] = product;
    editIndex = -1;
    alert("Product Updated ✅");
  }

  clearForm();
  saveProducts();
}

function editProduct(index) {

  const product = products[index];

  document.getElementById("id").value = product.id;
  document.getElementById("name").value = product.name;
  document.getElementById("code").value = product.code;
  document.getElementById("price").value = product.price;
  document.getElementById("image").value = product.image;
  document.getElementById("category").value = product.category;
  document.getElementById("stock").value = product.stock;
  document.getElementById("description").value = product.description;

  previewImage();
  editIndex = index;
}

function deleteProduct(index) {
  products.splice(index, 1);
  saveProducts();
}

function clearForm() {

  document.getElementById("id").value = "";
  document.getElementById("name").value = "";
  document.getElementById("code").value = "";
  document.getElementById("price").value = "";
  document.getElementById("image").value = "";
  document.getElementById("category").value = "";
  document.getElementById("stock").value = "";
  document.getElementById("description").value = "";
  document.getElementById("imagePreview").style.display = "none";
  editIndex = -1;
}

function displayProducts() {

  const container = document.getElementById("productList");
  container.innerHTML = "";

  products.forEach((product, index) => {
    container.innerHTML += `
      <div class="product-item">
        <b>${product.name}</b> - ₹${product.price}
        <button onclick="editProduct(${index})">Edit</button>
        <button onclick="deleteProduct(${index})">Delete</button>
      </div>
    `;
  });
}

displayProducts();