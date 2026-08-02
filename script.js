const button = document.querySelector("#add-vehicle-button");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "Vehicle form will be added next!"; 
});