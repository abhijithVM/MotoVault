const button = document.querySelector("#add-vehicle-button");
const message = document.querySelector("#message");
const formCard = document.querySelector("#vehicle-form-card");
const vehicleListCard = document.querySelector("#vehicle-list-card");
const form = document.querySelector("#vehicle-form");
const cancelButton = document.querySelector("#cancel-button");
const vehicleList = document.querySelector("#vehicles");

button.addEventListener("click", () => {
  formCard.classList.remove("hidden");
});

cancelButton.addEventListener("click", () => {
  formCard.classList.add("hidden");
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

  vehicleList.appendChild(li);
  vehicleListCard.classList.remove("hidden");
  form.reset();
  formCard.classList.add("hidden");
  message.textContent = "";
});
