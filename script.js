function exhibition(event) {
  event.preventDefault();
  alert("thanks for your registration");
}

let response = document.querySelector("#response");
response.addEventListener("submit", exhibition);
