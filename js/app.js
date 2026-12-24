const STORAGE_KEY = "smart_blood_bank_db_v1";
const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const DEFAULT_DATA = {
  donors: [
    { donor_id: 101, full_name: "Aarav Sharma", blood_group: "O+", age: 26, phone: "9876543210", city: "Bengaluru" },
    { donor_id: 102, full_name: "Meera Nair", blood_group: "A+", age: 31, phone: "9845012345", city: "Mysuru" },
    { donor_id: 103, full_name: "Rohan Verma", blood_group: "B-", age: 29, phone: "9900112233", city: "Mandya" },
    { donor_id: 104, full_name: "Ananya Rao", blood_group: "O-", age: 24, phone: "9741234567", city: "Bengaluru" },
    { donor_id: 105, full_name: "Karthik Gowda", blood_group: "AB+", age: 35, phone: "9611223344", city: "Hubballi" }
  ],
  units: [
    { bag_id: 5001, donor_id: 101, blood_group: "O+", volume_ml: 450, collected_date: "2026-12-01", expiry_date: "2027-01-12", status: "Available" },
    { bag_id: 5002, donor_id: 102, blood_group: "A+", volume_ml: 450, collected_date: "2026-12-04", expiry_date: "2027-01-15", status: "Available" },
    { bag_id: 5003, donor_id: 103, blood_group: "B-", volume_ml: 450, collected_date: "2026-12-07", expiry_date: "2027-01-18", status: "Available" },
    { bag_id: 5004, donor_id: 104, blood_group: "O-", volume_ml: 450, collected_date: "2026-12-10", expiry_date: "2027-01-21", status: "Available" },
    { bag_id: 5005, donor_id: 105, blood_group: "AB+", volume_ml: 450, collected_date: "2026-12-12", expiry_date: "2027-01-23", status: "Available" },
    { bag_id: 5006, donor_id: 101, blood_group: "O+", volume_ml: 450, collected_date: "2026-12-14", expiry_date: "2027-01-25", status: "Available" }
  ],
  requests: [
    { request_id: 901, hospital_name: "District General Hospital", blood_group: "O+", units_needed: 1, urgency: "Critical", status: "Pending" },
    { request_id: 902, hospital_name: "Apollo Specialty Care", blood_group: "A+", units_needed: 1, urgency: "High", status: "Fulfilled" },
    { request_id: 903, hospital_name: "City Trauma Center", blood_group: "O-", units_needed: 1, urgency: "Critical", status: "Pending" }
  ]
};

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return structuredClone(DEFAULT_DATA);
    }
  }
  return structuredClone(DEFAULT_DATA);
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function addDays(dateStr, days) {
  const d = new Date(dateStr + "T00:00:00");
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function renderDashboard() {
  const availableUnits = state.units.filter(u => u.status === "Available");
  const pendingReqs = state.requests.filter(r => r.status === "Pending");

  document.getElementById("statsGrid").innerHTML = `
    <div class="stat-card"><span>Registered Donors</span><strong>${state.donors.length}</strong></div>
    <div class="stat-card"><span>Available Blood Units</span><strong>${availableUnits.length}</strong></div>
    <div class="stat-card"><span>Pending Requests</span><strong>${pendingReqs.length}</strong></div>
    <div class="stat-card"><span>Fulfilled Requests</span><strong>${state.requests.length - pendingReqs.length}</strong></div>
  `;

  document.getElementById("bloodGrid").innerHTML = BLOOD_GROUPS.map(group => {
    const count = availableUnits.filter(u => u.blood_group === group).length;
    return `
      <div class="blood-card">
        <div class="group">${group}</div>
        <div class="count">${count}</div>
        <div class="label">Units Ready</div>
      </div>
    `;
  }).join("");

  document.getElementById("recentRequestsBody").innerHTML = state.requests.map(r => `
    <tr>
      <td>#${r.request_id}</td>
      <td>${r.hospital_name}</td>
      <td><strong>${r.blood_group}</strong></td>
      <td>${r.units_needed}</td>
      <td><span class="badge ${r.urgency === "Critical" ? "badge-crit" : "badge-warn"}">${r.urgency}</span></td>
      <td><span class="badge ${r.status === "Fulfilled" ? "badge-ok" : "badge-warn"}">${r.status}</span></td>
    </tr>
  `).join("");
}

function renderDonors() {
  const filter = document.getElementById("donorFilterGroup").value;
  const filtered = filter === "ALL" ? state.donors : state.donors.filter(d => d.blood_group === filter);

  document.getElementById("donorsTableBody").innerHTML = filtered.map(d => `
    <tr>
      <td>${d.donor_id}</td>
      <td>${d.full_name}</td>
      <td><strong>${d.blood_group}</strong></td>
      <td>${d.age}</td>
      <td>${d.phone}</td>
      <td>${d.city}</td>
      <td><button class="btn btn-secondary btn-sm" onclick="deleteDonor(${d.donor_id})">Remove</button></td>
    </tr>
  `).join("");
}

function renderUnits() {
  document.getElementById("unitsTableBody").innerHTML = state.units.map(u => `
    <tr>
      <td>#${u.bag_id}</td>
      <td>${u.donor_id}</td>
      <td><strong>${u.blood_group}</strong></td>
      <td>${u.volume_ml} ml</td>
      <td>${u.collected_date}</td>
      <td>${u.expiry_date}</td>
      <td><span class="badge ${u.status === "Available" ? "badge-ok" : "badge-warn"}">${u.status}</span></td>
    </tr>
  `).join("");
}

function renderRequests() {
  document.getElementById("requestsTableBody").innerHTML = state.requests.map(r => `
    <tr>
      <td>#${r.request_id}</td>
      <td>${r.hospital_name}</td>
      <td><strong>${r.blood_group}</strong></td>
      <td>${r.units_needed}</td>
      <td>${r.urgency}</td>
      <td><span class="badge ${r.status === "Fulfilled" ? "badge-ok" : "badge-warn"}">${r.status}</span></td>
      <td>
        ${r.status === "Pending"
          ? `<button class="btn btn-primary btn-sm" onclick="fulfillRequest(${r.request_id})">Issue Units</button>`
          : "Completed"}
      </td>
    </tr>
  `).join("");
}

function renderAll() {
  renderDashboard();
  renderDonors();
  renderUnits();
  renderRequests();
}

window.deleteDonor = function(donorId) {
  state.donors = state.donors.filter(d => d.donor_id !== donorId);
  saveState();
  renderAll();
  showToast(`Donor #${donorId} removed.`);
};

window.fulfillRequest = function(requestId) {
  const req = state.requests.find(r => r.request_id === requestId);
  if (!req) return;

  const matchingUnits = state.units.filter(u => u.status === "Available" && u.blood_group === req.blood_group);
  if (matchingUnits.length < req.units_needed) {
    showToast(`Insufficient ${req.blood_group} stock (${matchingUnits.length} available).`);
    return;
  }

  for (let i = 0; i < req.units_needed; i++) {
    matchingUnits[i].status = "Issued";
  }
  req.status = "Fulfilled";
  saveState();
  renderAll();
  showToast(`Issued ${req.units_needed} unit(s) of ${req.blood_group} to ${req.hospital_name}.`);
};

function runSqlPreview() {
  const preset = document.getElementById("sqlPreset");
  const queryText = preset.options[preset.selectedIndex].text;
  document.getElementById("sqlCodeDisplay").textContent = queryText;

  let headers = [];
  let rows = [];

  if (preset.value === "available_stock") {
    headers = ["blood_group", "available_units"];
    rows = BLOOD_GROUPS.map(g => [
      g,
      state.units.filter(u => u.status === "Available" && u.blood_group === g).length
    ]);
  } else if (preset.value === "eligible_donors") {
    headers = ["donor_id", "full_name", "blood_group", "city"];
    rows = state.donors.map(d => [d.donor_id, d.full_name, d.blood_group, d.city]);
  } else {
    headers = ["request_id", "hospital_name", "blood_group", "units_needed", "urgency"];
    rows = state.requests
      .filter(r => r.status === "Pending")
      .map(r => [r.request_id, r.hospital_name, r.blood_group, r.units_needed, r.urgency]);
  }

  document.getElementById("sqlResultHead").innerHTML = `<tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr>`;
  document.getElementById("sqlResultBody").innerHTML = rows.length
    ? rows.map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")
    : `<tr><td colspan="${headers.length}">0 rows returned</td></tr>`;
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
    if (btn.dataset.tab === "sql") runSqlPreview();
  });
});

const donorPhoneInput = document.getElementById("donorPhone");
donorPhoneInput.addEventListener("input", () => {
  // Keep only digits and limit the value to 10 characters.
  donorPhoneInput.value = donorPhoneInput.value.replace(/\D/g, "").slice(0, 10);
});

document.getElementById("donorForm").addEventListener("submit", e => {
  e.preventDefault();

  const phone = donorPhoneInput.value.trim();
  if (!/^[6-9]\d{9}$/.test(phone)) {
    donorPhoneInput.setCustomValidity("Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.");
    donorPhoneInput.reportValidity();
    donorPhoneInput.setCustomValidity("");
    return;
  }

  const nextId = state.donors.length ? Math.max(...state.donors.map(d => d.donor_id)) + 1 : 101;
  state.donors.push({
    donor_id: nextId,
    full_name: document.getElementById("donorName").value.trim(),
    blood_group: document.getElementById("donorGroup").value,
    age: Number(document.getElementById("donorAge").value),
    phone,
    city: document.getElementById("donorCity").value.trim()
  });
  saveState();
  renderAll();
  e.target.reset();
  showToast(`Donor #${nextId} registered.`);
});

document.getElementById("unitDonorId").addEventListener("input", e => {
  const donor = state.donors.find(d => d.donor_id === Number(e.target.value));
  document.getElementById("unitGroupInfo").textContent = donor
    ? `${donor.blood_group} (${donor.full_name})`
    : "Donor not found";
});

document.getElementById("unitForm").addEventListener("submit", e => {
  e.preventDefault();
  const donorId = Number(document.getElementById("unitDonorId").value);
  const donor = state.donors.find(d => d.donor_id === donorId);
  if (!donor) {
    showToast(`Donor ID ${donorId} not found in donors table.`);
    return;
  }
  const nextBag = state.units.length ? Math.max(...state.units.map(u => u.bag_id)) + 1 : 5001;
  const collected = document.getElementById("unitDate").value;
  state.units.push({
    bag_id: nextBag,
    donor_id: donorId,
    blood_group: donor.blood_group,
    volume_ml: Number(document.getElementById("unitVolume").value),
    collected_date: collected,
    expiry_date: addDays(collected, 42),
    status: "Available"
  });
  saveState();
  renderAll();
  e.target.reset();
  document.getElementById("unitDate").value = new Date().toISOString().split("T")[0];
  showToast(`Blood bag #${nextBag} added to inventory.`);
});

document.getElementById("requestForm").addEventListener("submit", e => {
  e.preventDefault();
  const nextReq = state.requests.length ? Math.max(...state.requests.map(r => r.request_id)) + 1 : 901;
  state.requests.push({
    request_id: nextReq,
    hospital_name: document.getElementById("reqHospital").value.trim(),
    blood_group: document.getElementById("reqGroup").value,
    units_needed: Number(document.getElementById("reqUnits").value),
    urgency: document.getElementById("reqUrgency").value,
    status: "Pending"
  });
  saveState();
  renderAll();
  e.target.reset();
  showToast(`Blood request #${nextReq} created.`);
});

document.getElementById("donorFilterGroup").addEventListener("change", renderDonors);
document.getElementById("runSqlBtn").addEventListener("click", runSqlPreview);
document.getElementById("resetDemoBtn").addEventListener("click", () => {
  state = structuredClone(DEFAULT_DATA);
  saveState();
  renderAll();
  showToast("Sample database records restored.");
});

document.getElementById("unitDate").value = new Date().toISOString().split("T")[0];
renderAll();
