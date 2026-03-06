const fullName = document.getElementById("full-name");
const eMail = document.getElementById("email");
const orderNo = document.getElementById("order-no");
const productCode = document.getElementById("product-code");
const quantity = document.getElementById("quantity");
const complaintCheckboxes = document.querySelectorAll('input[type="checkbox"]');
const complaintDesc = document.getElementById("complaint-description");
const solutionRadios = document.querySelectorAll('input[type="radio"]');
const solutionDesc = document.getElementById("solution-description");

function isEmpty() {
  if (fullName.value.trim()) {
    fullName.classList.remove("red-border");
    fullName.classList.add("green-border");
  } else {
    fullName.classList.remove("green-border");
    fullName.classList.add("red-border");
  }
}

fullName.addEventListener("change", isEmpty);
