// An array is a simple way to keep a list of vehicles while the app is open.
// localStorage lets the list remain after refreshing the page.
let vehicles = JSON.parse(localStorage.getItem("motovault-vehicles")) || [];

const form = document.querySelector("#vehicle-form");
const vehicleList = document.querySelector("#vehicle-list");
const emptyState = document.querySelector("#empty-state");
const clearButton = document.querySelector("#clear-garage");

const totalCount = document.querySelector("#total-count");
const serviceCount = document.querySelector("#service-count");
const readyCount = document.querySelector("#ready-count");

function saveVehicles() {
  localStorage.setItem("motovault-vehicles", JSON.stringify(vehicles));
}

function statusClass(status) {
  return status.toLowerCase().replaceAll(" ", "-");
}

function updateDashboard() {
  totalCount.textContent = vehicles.length;
  serviceCount.textContent = vehicles.filter((vehicle) => vehicle.status === "In Service").length;
  readyCount.textContent = vehicles.filter((vehicle) => vehicle.status === "Ready").length;
}

function renderVehicles() {
  vehicleList.innerHTML = "";
  emptyState.hidden = vehicles.length > 0;
  clearButton.disabled = vehicles.length === 0;

  vehicles.forEach((vehicle) => {
    const card = document.createElement("article");
    card.className = "vehicle-card";

    const details = document.createElement("div");
    const name = document.createElement("h3");
    const brand = document.createElement("p");
    const registration = document.createElement("p");
    const status = document.createElement("span");

    name.textContent = vehicle.name;
    brand.textContent = vehicle.brand;
    registration.className = "vehicle-meta";
    registration.textContent = vehicle.registration;
    status.className = `status status-${statusClass(vehicle.status)}`;
    status.textContent = vehicle.status;

    details.append(name, brand, registration, status);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Remove";
    deleteButton.addEventListener("click", () => removeVehicle(vehicle.id));

    card.append(details, deleteButton);
    vehicleList.append(card);
  });

  updateDashboard();
}

function removeVehicle(id) {
  vehicles = vehicles.filter((vehicle) => vehicle.id !== id);
  saveVehicles();
  renderVehicles();
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // Prevent the browser from reloading after form submission.

  const formData = new FormData(form);
  const newVehicle = {
    id: Date.now(),
    name: formData.get("vehicleName").trim(),
    brand: formData.get("vehicleBrand").trim(),
    registration: formData.get("registrationNumber").trim().toUpperCase(),
    status: formData.get("serviceStatus"),
  };

  vehicles.unshift(newVehicle);
  saveVehicles();
  renderVehicles();
  form.reset();
  document.querySelector("#vehicle-name").focus();
});

clearButton.addEventListener("click", () => {
  vehicles = [];
  saveVehicles();
  renderVehicles();
});

renderVehicles();
