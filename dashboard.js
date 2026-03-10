// ✅ Medicine data (can later come from backend or localStorage)
let medicines = [
  {
    name: "Paracetamol 500mg",
    type: "Tablets",
    expiry: "2025-12-15",
    quantity: 20,
    location: "Medicine Cabinet"
  },
  {
    name: "Amoxicillin 250mg",
    type: "Capsules",
    expiry: "2025-11-05",
    quantity: 15,
    location: "Refrigerator"
  },
  {
    name: "Cough Syrup",
    type: "Syrup",
    expiry: "2024-08-20",
    quantity: 1,
    location: "Medicine Cabinet"
  }
];

// ✅ Utility to calculate days remaining
function daysRemaining(expiryDate) {
  const today = new Date();
  const exp = new Date(expiryDate);
  const diff = Math.ceil((exp - today) / (1000 * 60 * 60 * 24));
  return diff;
}

// ✅ Render medicines dynamically
function renderMedicines(filter = "all", search = "") {
  const list = document.getElementById("medicineList");
  list.innerHTML = "";

  const filtered = medicines.filter(med => {
    const days = daysRemaining(med.expiry);
    let status =
      days < 0 ? "danger" : days <= 30 ? "warning" : "safe";
    const matchesFilter = filter === "all" || status === filter;
    const matchesSearch = med.name
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  filtered.forEach(med => {
    const days = daysRemaining(med.expiry);
    const status =
      days < 0 ? "danger" : days <= 30 ? "warning" : "safe";
    const daysText =
      days < 0
        ? `<span class="status danger">Expired ${Math.abs(days)} days ago</span>`
        : `<span class="status ${status}">${days} days remaining</span>`;

    const card = document.createElement("div");
    card.className = `medicine-card ${status}`;
    card.innerHTML = `
      <h3>${med.name}</h3>
      <span class="tag">${med.type}</span>
      <ul>
        <li>📅 Expires: ${new Date(med.expiry).toLocaleDateString()}</li>
        <li>📦 Quantity: ${med.quantity}</li>
        <li>📍 ${med.location}</li>
      </ul>
      ${daysText}
      <div class="actions">
        <button class="edit-btn">✏️</button>
        <button class="delete-btn">🗑️</button>
      </div>
    `;
    list.appendChild(card);
  });

  // Update stat counters
  document.getElementById("totalMedicines").textContent = medicines.length;
  document.getElementById("expiringSoon").textContent =
    medicines.filter(m => daysRemaining(m.expiry) <= 30 && daysRemaining(m.expiry) >= 0).length;
  document.getElementById("expired").textContent =
    medicines.filter(m => daysRemaining(m.expiry) < 0).length;

  // Button events
  document.querySelectorAll(".edit-btn").forEach((btn, i) => {
    btn.addEventListener("click", () => editMedicine(i));
  });
  document.querySelectorAll(".delete-btn").forEach((btn, i) => {
    btn.addEventListener("click", () => deleteMedicine(i));
  });
}

// ✅ Button handlers
function editMedicine(index) {
  const med = medicines[index];
  const newName = prompt("Edit medicine name:", med.name);
  if (newName) medicines[index].name = newName;
  renderMedicines();
}

function deleteMedicine(index) {
  if (confirm("Are you sure you want to delete this medicine?")) {
    medicines.splice(index, 1);
    renderMedicines();
  }
}

document.getElementById("logoutBtn").addEventListener("click", () => {
  alert("Logging out...");
  window.location.href = "index.html";
});

document.getElementById("addMedicineBtn").addEventListener("click", () => {
  const name = prompt("Enter medicine name:");
  const type = prompt("Enter type (e.g., Tablets, Syrup):");
  const expiry = prompt("Enter expiry date (YYYY-MM-DD):");
  const quantity = prompt("Enter quantity:");
  const location = prompt("Enter location:");

  if (name && expiry) {
    medicines.push({ name, type, expiry, quantity, location });
    renderMedicines();
  }
});

// ✅ Filters
document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter")
      .forEach(f => f.classList.remove("active"));
    btn.classList.add("active");
    renderMedicines(btn.dataset.filter);
  });
});

// ✅ Search
document.getElementById("searchBox").addEventListener("input", e => {
  renderMedicines(
    document.querySelector(".filter.active").dataset.filter,
    e.target.value
  );
});

// ✅ Initial render
renderMedicines();
