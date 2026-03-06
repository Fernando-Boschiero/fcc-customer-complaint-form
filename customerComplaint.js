const fullName = document.getElementById("full-name");
const eMail = document.getElementById("email");
const orderNo = document.getElementById("order-no");
const productCode = document.getElementById("product-code");
const quantity = document.getElementById("quantity");
const complaintCheckboxes = document.querySelectorAll('input[type="checkbox"]');
const complaintDesc = document.getElementById("complaint-description");
const solutionRadios = document.querySelectorAll('input[type="radio"]');
const solutionDesc = document.getElementById("solution-description");

function setClass(element, boolCheck) {
  if (boolCheck) {
    element.classList.remove("red-border");
    element.classList.add("green-border");
  } else {
    element.classList.remove("green-border");
    element.classList.add("red-border");
  }
}

//Check if name field is not empty
function isNotEmpty(element) {
  return element.value.trim() !== "";
}

//Check if email pattern is acceptable
function validateEmail(element) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(element.value);
}

//Checks name field for changes
fullName.addEventListener("change", () => {
  setClass(fullName, isNotEmpty(fullName));
});

//Checks email field for changes
eMail.addEventListener("change", () => {
  setClass(eMail, validateEmail(eMail));
});
