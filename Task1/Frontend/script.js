
const API = "http://localhost:4444/api/maintenance-requests";

let allRequests = [];

// Toast message
function showToast(message, error = false) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = error ? "toast error" : "toast";
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 3000);
}

// Safe HTML display
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

// GET - Fetch all requests
async function getAllRequests() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Server error: " + response.status);
        }

        allRequests = await response.json();

        displayRequests(allRequests);
        updateDashboard(allRequests);

    } catch (error) {
        console.error("GET Error:", error);

        document.getElementById("requestTable").innerHTML =
            `<tr><td colspan="8" class="empty">
            Backend connection failed. Check port 4444 and CORS.
            </td></tr>`;

        showToast(error.message || "Backend connection failed!", true);
    }
}

// Display table
function displayRequests(requests) {
    const table = document.getElementById("requestTable");

    if (requests.length === 0) {
        table.innerHTML = `
        <tr>
            <td colspan="8" class="empty">No requests found</td>
        </tr>`;
        return;
    }

    table.innerHTML = requests.map(r => {

        let statusClass = "pending";

        if (r.requestStatus === "Completed") {
            statusClass = "completed";
        } else if (r.requestStatus === "In Progress") {
            statusClass = "in-progress";
        }

        return `
        <tr>
            <td>${escapeHTML(r.requestId)}</td>
            <td>${escapeHTML(r.consumerName)}</td>
            <td>${escapeHTML(r.consumerNumber)}</td>
            <td>${escapeHTML(r.issueType)}</td>
            <td>${escapeHTML(r.serviceArea)}</td>
            <td>
                <span class="status ${statusClass}">
                    ${escapeHTML(r.requestStatus)}
                </span>
            </td>
            <td>${escapeHTML(r.submittedDate || "-")}</td>
            <td>
                <div class="actions">
                    <button class="action-btn view-btn"
                        data-action="view" data-id="${r.requestId}">
                        View
                    </button>

                    <button class="action-btn edit-btn"
                        data-action="edit" data-id="${r.requestId}">
                        Edit
                    </button>

                    <button class="action-btn delete-btn"
                        data-action="delete" data-id="${r.requestId}">
                        Delete
                    </button>
                </div>
            </td>
        </tr>`;
    }).join("");
}

// Dashboard counts
function updateDashboard(requests) {
    document.getElementById("totalRequests").textContent =
        requests.length;

    document.getElementById("pendingRequests").textContent =
        requests.filter(r => r.requestStatus === "Pending").length;

    document.getElementById("progressRequests").textContent =
        requests.filter(r => r.requestStatus === "In Progress").length;

    document.getElementById("completedRequests").textContent =
        requests.filter(r => r.requestStatus === "Completed").length;
}

// Form data
function getFormData() {
    return {
        consumerName: document.getElementById("consumerName").value.trim(),
        consumerNumber: document.getElementById("consumerNumber").value.trim(),
        issueType: document.getElementById("issueType").value,
        issueDescription: document.getElementById("issueDescription").value.trim(),
        serviceArea: document.getElementById("serviceArea").value.trim(),
        requestStatus: document.getElementById("requestStatus").value,
        submittedDate: document.getElementById("submittedDate").value || null
    };
}

// POST - Add and PUT - Update
document.getElementById("requestForm").addEventListener("submit",
async function(event) {
    event.preventDefault();

    const id = document.getElementById("requestId").value;
    const isUpdate = id !== "";

    try {
        const response = await fetch(
            isUpdate ? `${API}/${id}` : API,
            {
                method: isUpdate ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(getFormData())
            }
        );

        if (!response.ok) {
            throw new Error("Save failed: " + response.status);
        }

        showToast(isUpdate
            ? "Request updated successfully!"
            : "Request added successfully!");

        resetForm();
        await getAllRequests();

    } catch (error) {
        console.error("Save Error:", error);
        showToast(error.message, true);
    }
});

// GET - View by ID
async function viewRequest(id) {
    try {
        const response = await fetch(`${API}/${id}`);

        if (!response.ok) throw new Error("Request not found");

        const r = await response.json();

        document.getElementById("requestDetails").innerHTML = `
            <div class="detail-row"><strong>ID:</strong> ${escapeHTML(r.requestId)}</div>
            <div class="detail-row"><strong>Name:</strong> ${escapeHTML(r.consumerName)}</div>
            <div class="detail-row"><strong>Number:</strong> ${escapeHTML(r.consumerNumber)}</div>
            <div class="detail-row"><strong>Issue:</strong> ${escapeHTML(r.issueType)}</div>
            <div class="detail-row"><strong>Description:</strong> ${escapeHTML(r.issueDescription)}</div>
            <div class="detail-row"><strong>Area:</strong> ${escapeHTML(r.serviceArea)}</div>
            <div class="detail-row"><strong>Status:</strong> ${escapeHTML(r.requestStatus)}</div>
            <div class="detail-row"><strong>Date:</strong> ${escapeHTML(r.submittedDate || "-")}</div>
        `;

        document.getElementById("viewModal").style.display = "flex";

    } catch (error) {
        showToast(error.message, true);
    }
}

// PUT - Load request into form
async function editRequest(id) {
    try {
        const response = await fetch(`${API}/${id}`);

        if (!response.ok) throw new Error("Request not found");

        const r = await response.json();

        document.getElementById("requestId").value = r.requestId;
        document.getElementById("consumerName").value = r.consumerName;
        document.getElementById("consumerNumber").value = r.consumerNumber;
        document.getElementById("issueType").value = r.issueType;
        document.getElementById("issueDescription").value = r.issueDescription;
        document.getElementById("serviceArea").value = r.serviceArea;
        document.getElementById("requestStatus").value = r.requestStatus;
        document.getElementById("submittedDate").value = r.submittedDate || "";

        document.getElementById("formTitle").textContent =
            "Update Maintenance Request";

        document.getElementById("submitBtn").textContent =
            "✏️ Update Request";

        document.getElementById("cancelBtn").hidden = false;

        document.getElementById("requestForm").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {
        showToast(error.message, true);
    }
}

// DELETE - Delete request
async function deleteRequest(id) {
    if (!confirm("Are you sure you want to delete request ID " + id + "?")) {
        return;
    }

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) throw new Error("Delete failed");

        if (document.getElementById("requestId").value === String(id)) {
            resetForm();
        }

        showToast("Request deleted successfully!");
        await getAllRequests();

    } catch (error) {
        showToast(error.message, true);
    }
}

// Table button actions
document.getElementById("requestTable").addEventListener("click",
function(event) {
    const btn = event.target.closest("button[data-action]");
    if (!btn) return;

    const id = btn.dataset.id;

    if (btn.dataset.action === "view") viewRequest(id);
    if (btn.dataset.action === "edit") editRequest(id);
    if (btn.dataset.action === "delete") deleteRequest(id);
});

// Search
function searchRequests() {
    const value = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const filtered = allRequests.filter(r =>
        String(r.consumerName || "").toLowerCase().includes(value) ||
        String(r.consumerNumber || "").toLowerCase().includes(value)
    );

    displayRequests(filtered);
}

// Clear search
function clearSearch() {
    document.getElementById("searchInput").value = "";
    displayRequests(allRequests);
}

// Reset form
function resetForm() {
    document.getElementById("requestForm").reset();
    document.getElementById("requestId").value = "";

    document.getElementById("formTitle").textContent =
        "Add Maintenance Request";

    document.getElementById("submitBtn").textContent =
        "➕ Add Request";

    document.getElementById("cancelBtn").hidden = true;
}

// Close modal
function closeModal() {
    document.getElementById("viewModal").style.display = "none";
}

// Enter key search
document.getElementById("searchInput").addEventListener("keydown",
function(event) {
    if (event.key === "Enter") searchRequests();
});

// Load data on page open
document.addEventListener("DOMContentLoaded", getAllRequests);
