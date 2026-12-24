const button = document.querySelector("#add-vehicle-button");
const message = document.querySelector("#message");
const formCard = document.querySelector("#vehicle-form-card");
const vehicleListCard = document.querySelector("#vehicle-list-card");
const vehicleList = document.querySelector("#vehicle-list");
const vehicles = document.querySelector("#vehicles");
const form = document.querySelector("#vehicle-form");
const cancelButton = document.querySelector("#cancel-button");

button.addEventListener("click", () => {
  formCard.hidden = false;
});

cancelButton.addEventListener("click", () => {
  formCard.hidden = true;
  form.reset();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.elements.name.value.trim();
  const reg = form.elements.reg.value.trim();

  if (!name || !reg) return;

  const li = document.createElement("li");
  li.className = "vehicle-item";
  li.innerHTML = `
    <span class="vehicle-name">${name} (${reg})</span>
    <button class="edit-button" type="button">Edit</button>
    <button class="delete-button" type="button">Delete</button>
  `;

  vehicles.appendChild(li);
  vehicleListCard.hidden = false;
  vehicleList.hidden = false;
  form.reset();
  formCard.hidden = true;
  message.textContent = "";
});
