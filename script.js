document.getElementById("form").addEventListener("submit", function(e) {

  let isValid = true;

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  document.getElementById("nameError").innerText = "";
  document.getElementById("emailError").innerText = "";
  document.getElementById("passwordError").innerText = "";

  if (name === "") {
    document.getElementById("nameError").innerText = "Name is required";
    isValid = false;
  }

  let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email === "") {
    document.getElementById("emailError").innerText = "Email is required";
    isValid = false;
  } else if (!pattern.test(email)) {
    document.getElementById("emailError").innerText = "Invalid email";
    isValid = false;
  }

  if (password.length < 6) {
    document.getElementById("passwordError").innerText = "Minimum 6 characters required";
    isValid = false;
  }

  if (!isValid) {
    e.preventDefault();
  }

});