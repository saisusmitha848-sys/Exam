
const API = "http://localhost:5555/api/products";

let products = [];

const form = document.getElementById("productForm");
const table = document.getElementById("productTable");
const message = document.getElementById("message");

// GET - Display all products
async function loadProducts() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        products = await response.json();
        displayProducts(products);
        updateStats(products);

    } catch (error) {
        table.innerHTML =
            `<tr><td colspan="7">Backend connection failed. Check port 5555.</td></tr>`;
        showMessage(error.message, true);
    }
}

// Display products in table
function displayProducts(data) {
    if (data.length === 0) {
        table.innerHTML =
            `<tr><td colspan="7">No products found. Add your first product!</td></tr>`;
    } else {
        table.innerHTML = data.map(p => `
            <tr>
                <td>${p.productId}</td>
                <td><strong>${escapeHTML(p.productName)}</strong></td>
                <td>${escapeHTML(p.category)}</td>
                <td>₹${Number(p.price).toLocaleString("en-IN")}</td>
                <td>${p.quantity}</td>
                <td>${escapeHTML(p.description)}</td>
                <td>
                    <button class="edit-btn"
                        onclick="editProduct(${p.productId})">Edit</button>
                    <button class="delete-btn"
                        onclick="deleteProduct(${p.productId})">Delete</button>
                </td>
            </tr>
        `).join("");
    }

    document.getElementById("productCount").textContent =
        `Showing ${data.length} products`;
}

// Update dashboard cards
function updateStats(data) {
    const stock = data.reduce((sum, p) => sum + Number(p.quantity || 0), 0);
    const value = data.reduce((sum, p) =>
        sum + Number(p.price || 0) * Number(p.quantity || 0), 0);

    document.getElementById("totalProducts").textContent = data.length;
    document.getElementById("totalStock").textContent = stock;
    document.getElementById("totalValue").textContent =
        "₹" + value.toLocaleString("en-IN", {
            maximumFractionDigits: 2
        });
}

// POST - Add product
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("productId").value;

    const product = {
        productName: document.getElementById("productName").value.trim(),
        description: document.getElementById("description").value.trim(),
        category: document.getElementById("category").value.trim(),
        price: Number(document.getElementById("price").value),
        quantity: Number(document.getElementById("quantity").value)
    };

    if (!product.productName || !product.description || !product.category ||
        document.getElementById("price").value === "" ||
        document.getElementById("quantity").value === "" ||
        !Number.isFinite(product.price) || !Number.isInteger(product.quantity) ||
        product.price < 0 || product.quantity < 0) {
        showMessage("Please enter valid product details.", true);
        return;
    }

    try {
        const response = await fetch(id ? `${API}/${id}` : API, {
            method: id ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            throw new Error(id ? "Product update failed" : "Product addition failed");
        }

        showMessage(id ? "Product updated successfully!" :
            "Product added successfully!");

        resetForm();
        await loadProducts();

    } catch (error) {
        showMessage(error.message, true);
    }
});

// PUT - Load product details into form
function editProduct(id) {
    const p = products.find(item => item.productId === id);

    if (!p) return;

    document.getElementById("productId").value = p.productId;
    document.getElementById("productName").value = p.productName;
    document.getElementById("description").value = p.description;
    document.getElementById("category").value = p.category;
    document.getElementById("price").value = p.price;
    document.getElementById("quantity").value = p.quantity;

    document.getElementById("formTitle").textContent = "Update Product";
    document.getElementById("submitBtn").textContent = "Update Product";

    document.getElementById("cancelBtn").style.display = "inline-block";

    document.getElementById("addProduct").scrollIntoView({
        behavior: "smooth"
    });
}

// DELETE - Delete product
async function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Product deletion failed");
        }

        showMessage("Product deleted successfully!");
        await loadProducts();

    } catch (error) {
        showMessage(error.message, true);
    }
}

// GET - Find product by ID
async function findById() {
    const id = document.getElementById("searchId").value;

    if (!id || Number(id) <= 0) {
        showMessage("Please enter a valid product ID.", true);
        return;
    }

    try {
        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Product not found!");
            }
            throw new Error("Unable to find product");
        }

        const product = await response.json();
        displayProducts([product]);

    } catch (error) {
        table.innerHTML =
            `<tr><td colspan="7">${escapeHTML(error.message)}</td></tr>`;
        document.getElementById("productCount").textContent =
            "Showing 0 products";
    }
}

// Search by product name or category
document.getElementById("searchInput").addEventListener("input", function() {
    const value = this.value.toLowerCase();

    const filtered = products.filter(p =>
        (p.productName || "").toLowerCase().includes(value) ||
        (p.category || "").toLowerCase().includes(value)
    );

    displayProducts(filtered);
});

// Clear search
function clearSearch() {
    document.getElementById("searchInput").value = "";
    document.getElementById("searchId").value = "";
    displayProducts(products);
    message.textContent = "";
}

// Reset form
function resetForm() {
    form.reset();
    document.getElementById("productId").value = "";
    document.getElementById("formTitle").textContent = "Add New Product";
    document.getElementById("submitBtn").textContent = "＋ Add Product";
    document.getElementById("cancelBtn").style.display = "none";
}

// Show messages
function showMessage(text, error = false) {
    message.textContent = text;
    message.style.color = error ? "#d44848" : "#159c7c";
}

// Escape text before displaying it in HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Initial loading
document.getElementById("cancelBtn").style.display = "none";
loadProducts();
