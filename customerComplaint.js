const fullName = document.getElementById("full-name");
const eMail = document.getElementById("email");
const orderNo = document.getElementById("order-no");
const productCode = document.getElementById("product-code");
const quantity = document.getElementById("quantity");
const complaintFieldset = document.getElementById("complaints-group");
const complaintCheckboxes = document.querySelectorAll('input[type="checkbox"]');
const complaintDesc = document.getElementById("complaint-description");
const solutionRadios = document.querySelectorAll('input[type="radio"]');
const solutionDesc = document.getElementById("solution-description");
const solutionFieldset = document.getElementById("solutions-group");
const submitBtn = document.getElementById("submit-btn");
const otherComplaint = document.getElementById("other-complaint");
const otherSolution = document.getElementById("other-solution");

//Function for updating border color
function setClass(element, booleanCheck) {
  if (booleanCheck) {
    element.style.borderColor = "green";
  } else {
    element.style.borderColor = "red";
  }
}

//Check if name field is not empty
function isNotEmpty(element) {
  return element.value.trim() !== "";
}

//Check if email pattern is acceptable
function validateEmail(element) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(element.value.trim());
}
//Check if order No. has 10 digits starting with 2024
function validateOrderNo(element) {
  const orderPattern = /^2024[\d]{6}$/;
  return orderPattern.test(element.value.trim());
}
//Check if product-code follows the pattern XX##-X###-XX#
function validateOrderCode(element) {
  const orderPattern = /^[a-zA-Z]{2}\d{2}\-[a-zA-Z]\d{3}\-[a-zA-Z]{2}\d$/;
  return orderPattern.test(element.value.trim());
}

//Check if the quantity field contains a positive integer
function validateInteger(element) {
  return Number(element.value.trim()) > 0;
}

//Check if any complaint checkbox is checked
function validateChecked(field, elements) {
  return [...elements].some((el) => el.checked);
}

//Validates if character length is over 20 chars
function validateCharLength(element) {
  return element.value.length >= 20 ? true : false;
}

//Checks name field for changes
fullName.addEventListener("change", () => {
  setClass(fullName, isNotEmpty(fullName));
});

//Checks email field for changes
eMail.addEventListener("change", () => {
  setClass(eMail, validateEmail(eMail));
});

//Checks order No. field for changes
orderNo.addEventListener("change", () => {
  setClass(orderNo, validateOrderNo(orderNo));
});

//Checks Product Code field for changes
productCode.addEventListener("change", () => {
  setClass(productCode, validateOrderCode(productCode));
});

//Checks quantity field for changes
quantity.addEventListener("change", () => {
  setClass(quantity, validateInteger(quantity));
});

//Checks checkbox field for changes
complaintCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const valid = validateChecked(complaintFieldset, complaintCheckboxes);
    setClass(complaintFieldset, valid);
  });
});

//Checks if checkbox/radio is checked and calls additional function if positive.
function isChecked(other, field) {
  if (!other.checked) {
    field.classList.remove("red-border");
    field.classList.remove("green-border");
    return true;
  }

  const valid = validateCharLength(field);
  setClass(field, valid);
  return valid;
}

//Checks complaint field for changes
complaintDesc.addEventListener("change", () => {
  isChecked(otherComplaint, complaintDesc);
});

//Validates if character length is over 20 chars

//Checks radio fields for changes
solutionRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    const valid = validateChecked(solutionFieldset, solutionRadios);
    setClass(solutionFieldset, valid);
  });
});

//Checks solution field for changes
solutionDesc.addEventListener("change", () => {
  isChecked(otherSolution, solutionDesc);
});

const fieldMap = {
  "full-name": fullName,
  email: eMail,
  "order-no": orderNo,
  "product-code": productCode,
  quantity: quantity,
  "complaints-group": complaintFieldset,
  "complaint-description": complaintDesc,
  "solutions-group": solutionFieldset,
  "solution-description": solutionDesc,
};

function validateForm() {
  const formStatus = {
    "full-name": isNotEmpty(fullName),
    email: validateEmail(eMail),
    "order-no": validateOrderNo(orderNo),
    "product-code": validateOrderCode(productCode),
    quantity: validateInteger(quantity),
    "complaints-group": [...complaintCheckboxes].some((el) => el.checked),
    "complaint-description": isChecked(otherComplaint, complaintDesc),
    "solutions-group": [...solutionRadios].some((el) => el.checked),
    "solution-description": isChecked(otherSolution, solutionDesc),
  };

  return formStatus;
}

function isValid(form) {
  let formIsValid = true;

  for (const key in form) {
    if (!form[key]) {
      // only run setClass if the key has a mapped field
      if (fieldMap[key]) {
        setClass(fieldMap[key], false);
      }

      formIsValid = false;
    }
  }

  return formIsValid;
}

const formElement = document.querySelector("form");

formElement.addEventListener("submit", (e) => {
  const form = validateForm();

  if (!isValid(form)) {
    e.preventDefault();
  }
});
