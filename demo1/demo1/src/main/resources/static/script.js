const BASE_URL = "http://localhost:9121";

const statusEl = document.getElementById("status");
const formEl = document.getElementById("productForm");
const tableBodyEl = document.getElementById("productTableBody");
const singleResultEl = document.getElementById("singleResult");
const searchIdEl = document.getElementById("searchId");

function showStatus(message) {
  statusEl.textContent = message;
}

function getFormProduct() {
  return {
    productId: Number(document.getElementById("productId").value),
    productName: document.getElementById("productName").value.trim(),
    category: document.getElementById("category").value.trim(),
    price: Number(document.getElementById("price").value)
  };
}

function fillForm(product) {
  document.getElementById("productId").value = product.productId;
  document.getElementById("productName").value = product.productName ?? "";
  document.getElementById("category").value = product.category ?? "";
  document.getElementById("price").value = product.price;
}

function renderProducts(products) {
  tableBodyEl.innerHTML = "";

  if (products.length === 0) {
    const emptyRow = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 5;
    cell.textContent = "No products found.";
    emptyRow.appendChild(cell);
    tableBodyEl.appendChild(emptyRow);
    return;
  }

  products.forEach((product) => {
    const row = document.createElement("tr");

    const idCell = document.createElement("td");
    idCell.textContent = product.productId;

    const nameCell = document.createElement("td");
    nameCell.textContent = product.productName ?? "";

    const categoryCell = document.createElement("td");
    categoryCell.textContent = product.category ?? "";

    const priceCell = document.createElement("td");
    priceCell.textContent = product.price;

    const actionsCell = document.createElement("td");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "btn btn-update";
    editBtn.onclick = () => fillForm(product);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "btn btn-delete";
    deleteBtn.onclick = () => deleteProduct(product.productId);

    actionsCell.appendChild(editBtn);
    actionsCell.appendChild(deleteBtn);

    row.append(idCell, nameCell, categoryCell, priceCell, actionsCell);
    tableBodyEl.appendChild(row);
  });
}

// 1. GET ALL: GET /products
async function getAllProducts() {
  try {
    const res = await fetch(`${BASE_URL}/products`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderProducts(data);
    singleResultEl.classList.add("hidden");
  } catch (err) {
    showStatus(`Failed to load products: ${err.message}`);
  }
}

// 2. GET BY ID: GET /products/{id}
async function getProductById() {
  const id = searchIdEl.value.trim();
  if (!id) {
    showStatus("Please enter a Product ID to search.");
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error(`Product ${id} not found`);
    const product = await res.json();

    singleResultEl.classList.remove("hidden");
    singleResultEl.textContent =
      `Found -> ID: ${product.productId} | Name: ${product.productName} | Category: ${product.category} | Price: ${product.price}`;
    fillForm(product);
    showStatus(`Loaded product ${id}`);
  } catch (err) {
    singleResultEl.classList.add("hidden");
    showStatus(err.message);
  }
}

// 3. POST (ADD): POST /product/add
async function addProduct(event) {
  event.preventDefault();
  const product = getFormProduct();

  try {
    const res = await fetch(`${BASE_URL}/product/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });
    const text = await res.text();
    showStatus(text);
    formEl.reset();
    getAllProducts();
  } catch (err) {
    showStatus(`Add failed: ${err.message}`);
  }
}

// 4. PUT (UPDATE): PUT /update/{id}
async function updateProduct() {
  const product = getFormProduct();
  if (!product.productId) {
    showStatus("Enter a valid Product ID to update.");
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/update/${product.productId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });
    const text = await res.text();
    showStatus(text);
    getAllProducts();
  } catch (err) {
    showStatus(`Update failed: ${err.message}`);
  }
}

// 5. DELETE: DELETE /delete/{id}
async function deleteProduct(id) {
  if (!id) {
    showStatus("Please enter a Product ID to delete.");
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/delete/${id}`, {
      method: "DELETE"
    });
    const text = await res.text();
    showStatus(text);
    singleResultEl.classList.add("hidden");
    getAllProducts();
  } catch (err) {
    showStatus(`Delete failed: ${err.message}`);
  }
}

formEl.addEventListener("submit", addProduct);
document.getElementById("updateBtn").addEventListener("click", updateProduct);
document.getElementById("getByIdBtn").addEventListener("click", getProductById);
document.getElementById("getAllBtn").addEventListener("click", getAllProducts);
document.getElementById("deleteByIdBtn").addEventListener("click", () => {
  deleteProduct(searchIdEl.value.trim());
});

getAllProducts();