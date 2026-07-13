var productName = document.getElementById("productName");
var productCategory = document.getElementById("productCategory");
var productPrice = document.getElementById("productPrice");
var productCount = document.getElementById("productCount");
var productDiscount = document.getElementById("productDiscount");
var productDesc = document.getElementById("productDesc");

var productModal = document.getElementById("productModal");
var productModalTitle = document.getElementById("productModalTitle");

var productStorage = [];
var editingIndex = null;
var currentSearchTerm = "";

var NAME_REGEX = /^[A-Za-z\s]+$/;
var PRICE_REGEX = /^\d+(\.\d+)?$/;
var CATEGORY_REGEX = /^[A-Za-z0-9\s]+$/;
var COUNT_REGEX = /^\d+$/;
var DISCOUNT_REGEX = /^\d+(\.\d+)?$/;

/* ---------- Theme ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  var toggle = document.getElementById("themeToggle");
  var moon = document.getElementById("themeMoon");
  if (theme === "light") {
    toggle.classList.add("day");
    moon.classList.add("sun");
  } else {
    toggle.classList.remove("day");
    moon.classList.remove("sun");
  }
}

function toggleTheme() {
  var current =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  var next = current === "dark" ? "light" : "dark";
  localStorage.setItem("theme", next);
  applyTheme(next);
}

(function initTheme() {
  var saved = localStorage.getItem("theme");
  if (!saved) {
    saved =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  }
  applyTheme(saved);
})();

/* ---------- Modal ---------- */
function openAddModal() {
  editingIndex = null;
  productModalTitle.textContent = "Add New Product";
  productName.value = "";
  productCategory.value = "";
  productPrice.value = "";
  productCount.value = "1";
  productDiscount.value = "0";
  productDesc.value = "";
  clearFieldErrors();
  updatePricePreview();
  productModal.classList.add("open");
  productName.focus();
}

function openEditModal(index) {
  editingIndex = index;
  var p = productStorage[index];
  productModalTitle.textContent = "Update Product";
  productName.value = p.name;
  productCategory.value = p.category;
  productPrice.value = p.price;
  productCount.value = p.count;
  productDiscount.value = p.discount;
  productDesc.value = p.desc;
  clearFieldErrors();
  updatePricePreview();
  productModal.classList.add("open");
}

function closeProductModal() {
  productModal.classList.remove("open");
  editingIndex = null;
}

productModal.addEventListener("click", function (e) {
  if (e.target === productModal) {
    closeProductModal();
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && productModal.classList.contains("open")) {
    closeProductModal();
  }
});

/* ---------- Price preview ---------- */
function updatePricePreview() {
  var price = parseFloat(productPrice.value);
  var discount = parseFloat(productDiscount.value);
  if (isNaN(price) || price < 0) price = 0;
  if (isNaN(discount) || discount < 0) discount = 0;
  if (discount > 100) discount = 100;
  var final = price - (price * discount) / 100;
  document.getElementById("previewOriginal").textContent =
    "$" + price.toFixed(2);
  document.getElementById("previewFinal").textContent = "$" + final.toFixed(2);
}

/* ---------- Validation ---------- */
function clearFieldErrors() {
  [
    "productName",
    "productCategory",
    "productPrice",
    "productCount",
    "productDiscount",
  ].forEach(function (id) {
    document.getElementById(id).classList.remove("invalid");
    document.getElementById(id + "Error").textContent = "";
  });
}

function setFieldError(id, message) {
  document.getElementById(id).classList.add("invalid");
  document.getElementById(id + "Error").textContent = message;
}

function validateProductForm() {
  clearFieldErrors();
  var valid = true;

  if (!productName.value.trim() || !NAME_REGEX.test(productName.value.trim())) {
    setFieldError("productName", "Product name must contain letters only.");
    valid = false;
  }

  if (
    !productCategory.value.trim() ||
    !CATEGORY_REGEX.test(productCategory.value.trim())
  ) {
    setFieldError(
      "productCategory",
      "Category must contain letters and/or numbers only.",
    );
    valid = false;
  }

  if (
    !productPrice.value.trim() ||
    !PRICE_REGEX.test(productPrice.value.trim())
  ) {
    setFieldError("productPrice", "Price must be a valid number.");
    valid = false;
  }

  if (
    !productCount.value.trim() ||
    !COUNT_REGEX.test(productCount.value.trim()) ||
    parseInt(productCount.value, 10) <= 0
  ) {
    setFieldError(
      "productCount",
      "Count must be a whole number greater than zero.",
    );
    valid = false;
  }

  if (
    !productDiscount.value.trim() ||
    !DISCOUNT_REGEX.test(productDiscount.value.trim()) ||
    parseFloat(productDiscount.value) < 0 ||
    parseFloat(productDiscount.value) > 100
  ) {
    setFieldError(
      "productDiscount",
      "Discount must be a number between 0 and 100.",
    );
    valid = false;
  }

  return valid;
}

/* ---------- Save (add / update / merge duplicates) ---------- */
function findDuplicateIndex(name, category, excludeIndex) {
  for (var i = 0; i < productStorage.length; i++) {
    if (i === excludeIndex) continue;
    if (
      productStorage[i].name.trim().toLowerCase() ===
        name.trim().toLowerCase() &&
      productStorage[i].category.trim().toLowerCase() ===
        category.trim().toLowerCase()
    ) {
      return i;
    }
  }
  return -1;
}

function saveProduct() {
  if (!validateProductForm()) {
    return;
  }

  var name = productName.value.trim();
  var category = productCategory.value.trim();
  var price = parseFloat(productPrice.value);
  var count = parseInt(productCount.value, 10);
  var discount = parseFloat(productDiscount.value);
  var desc = productDesc.value.trim();

  var duplicateIndex = findDuplicateIndex(name, category, editingIndex);

  if (editingIndex !== null) {
    if (duplicateIndex !== -1) {
      productStorage[duplicateIndex].count += count;
      productStorage[duplicateIndex].price = price;
      productStorage[duplicateIndex].discount = discount;
      productStorage[duplicateIndex].desc = desc;
      productStorage.splice(editingIndex, 1);
    } else {
      productStorage[editingIndex] = {
        name: name,
        category: category,
        price: price,
        count: count,
        discount: discount,
        desc: desc,
      };
    }
  } else if (duplicateIndex !== -1) {
    productStorage[duplicateIndex].count += count;
    productStorage[duplicateIndex].price = price;
    productStorage[duplicateIndex].discount = discount;
    productStorage[duplicateIndex].desc = desc;
  } else {
    productStorage.push({
      name: name,
      category: category,
      price: price,
      count: count,
      discount: discount,
      desc: desc,
    });
  }

  displayProducts(currentSearchTerm);
  closeProductModal();
}

/* ---------- Delete ---------- */
function deleteProduct(index) {
  productStorage.splice(index, 1);
  displayProducts(currentSearchTerm);
}

/* ---------- Search ---------- */
function searchProduct(term) {
  currentSearchTerm = term;
  displayProducts(term);
}

function escapeHtml(str) {
  var div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML;
}

function highlightMatch(text, term) {
  var safeText = escapeHtml(text);
  if (!term) return safeText;
  var safeTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  var regex = new RegExp("(" + safeTerm + ")", "ig");
  return safeText.replace(regex, "<span class='highlight'>$1</span>");
}

/* ---------- Render ---------- */
function displayProducts(term) {
  term = term || "";
  var matches = [];

  for (var i = 0; i < productStorage.length; i++) {
    var p = productStorage[i];
    var haystack = (p.name + " " + p.category + " " + p.desc).toLowerCase();
    if (haystack.includes(term.toLowerCase())) {
      matches.push({ index: i, product: p });
    }
  }

  var tableBody = document.getElementById("tableBody");
  var searchMeta = document.getElementById("searchMeta");

  if (matches.length === 0) {
    tableBody.innerHTML =
      "<tr><td colspan='10'><div class='empty-state'><div class='empty-icon'> <i class='fa-solid fa-file-circle-plus'></i> </div>" +
      (productStorage.length === 0
        ? 'No products yet. Click "Add New Product" above to get started.'
        : "No products match your search.") +
      "</div></td></tr>";
  } else {
    var container = ``;
    for (var j = 0; j < matches.length; j++) {
      var idx = matches[j].index;
      var item = matches[j].product;
      var price = parseFloat(item.price) || 0;
      var discount = parseFloat(item.discount) || 0;
      var finalPrice = price - (price * discount) / 100;

      container += `
      <tr>
        <td><span class="badge-index">${j + 1}</span></td>
        <td>${highlightMatch(item.name, term)}</td>
        <td><span class="category-tag">${highlightMatch(item.category, term)}</span></td>
        <td><span class="qty-badge">${item.count} </span></td>
        <td><span class="original-price">$${price.toFixed(2)}</span></td>
        <td><span class="discount-tag">${discount}%</span></td>
        <td><span class="price-tag">$${finalPrice.toFixed(2)}</span></td>
        <td>${highlightMatch(item.desc, term)}</td>
        <td>
          <div class="actions-cell">
            <button class="btn btn-warning btn-icon" onclick="openEditModal(${idx})">Update</button>
          </div>
        </td>
        <td>
          <div class="actions-cell">
            <button class="btn btn-danger btn-icon" onclick="deleteProduct(${idx})">Delete</button>
          </div>
        </td>
      </tr>`;
    }
    tableBody.innerHTML = container;
  }

  searchMeta.textContent = term
    ? matches.length +
      " result" +
      (matches.length === 1 ? "" : "s") +
      ' for "' +
      term +
      '"'
    : productStorage.length +
      " product" +
      (productStorage.length === 1 ? "" : "s") +
      " total";
}

displayProducts();
