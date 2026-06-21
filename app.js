const form = document.getElementById("contactForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirm-password").value;
  let address = document.getElementById("address").value.trim();
  let contact = document.getElementById("contact-no").value.trim();

  if (
    name === "" ||
    email === "" ||
    password === "" ||
    confirmPassword === "" ||
    address === "" ||
    contact === ""
  ) {
    message.innerHTML = "Please fill all fields!";
    message.style.color = "red";
    return;
  }

  if (password !== confirmPassword) {
    message.innerHTML = "Passwords do not match!";
    message.style.color = "red";
    return;
  }

  if (contact.length < 11) {
    message.innerHTML = "Enter a valid contact number!";
    message.style.color = "red";
    return;
  }

  message.innerHTML = "Form Submitted Successfully!";
  message.style.color = "green";

  form.reset();
});
