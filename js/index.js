var inputname = document.getElementById("inputname");
var inputemail = document.getElementById("inputemail");
var inputpassword = document.getElementById("inputpassword");
var loginemail = document.getElementById("loginemail");
var loginpassword = document.getElementById("loginpassword");
var regex = {
  inputemail: /^\w{1,20}@(yahoo|gmail|hotmail)\.(com|net)$/i,
  inputname: /^[a-zA-Z]{3,20}$/,
  inputpassword: /^[A-Z]\w{1,5}(@|!|#|$|%|\^)\w{1,10}$/,
};
var users = [];
if (localStorage.getItem("form")) {
  users = JSON.parse(localStorage.getItem("form"));
}
// =================================
// register
function createuser() {
  if (
    inputname.value.trim() === "" ||
    inputemail.value.trim() === "" ||
    inputpassword.value.trim() === ""
  ) {
    const message = document.getElementById("message");
    message.classList.remove("d-none");
    message.classList.remove("text-primary");
    message.classList.add("text-danger");
    message.innerHTML = "All inputs are required";
    return;
  }
  if (
    checkvalidation(inputname) &
    checkvalidation(inputemail) &
    checkvalidation(inputpassword)
  ) {
    document.getElementById("message").classList.add("d-none");
    var user = {
      u_name: inputname.value,
      u_email: inputemail.value,
      u_password: inputpassword.value,
    };
    const userExists = users.find((u) => u.u_email === inputemail.value);
    if (userExists) {
      document.getElementById("message").innerHTML =
        "User email already exists";
      document.getElementById("message").classList.remove("text-primary");
      document.getElementById("message").classList.add("text-danger");
      document.getElementById("message").classList.remove("d-none");
    } else {
      users.push(user);
      console.log(users);
      document.getElementById("message").innerHTML = "sucess";
      document.getElementById("message").classList.remove("d-none");
      document.getElementById("message").classList.remove("text-danger");
      document.getElementById("message").classList.add("text-primary");
      localStorage.setItem("form", JSON.stringify(users));
      clearuser();
    }
  }
}
// =============================
function checkAllInputsFilled() {
  if (
    inputname.value.trim() !== "" &&
    inputemail.value.trim() !== "" &&
    inputpassword.value.trim() !== ""
  ) {
    const message = document.getElementById("message");
    if (message.innerHTML === "All inputs are required") {
      message.classList.add("d-none");
    }
  }
}
// =====================================
function clearuser() {
  inputemail.value = "";
  inputname.value = "";
  inputpassword.value = "";
}
// ===================================
function checkvalidation(valueinput) {
  if (regex[valueinput.id].test(valueinput.value)) {
    valueinput.nextElementSibling.classList.add("d-none");
    return true;
  } else {
    valueinput.nextElementSibling.classList.remove("d-none");
    return false;
  }
}
// =========================
// login
function loginuser() {
  if (loginemail.value.trim() === "" || loginpassword.value.trim() === "") {
    const message = document.getElementById("loginmessage");
    message.classList.remove("d-none");
    message.innerHTML = "All inputs are required";
    return;
  }
  users = JSON.parse(localStorage.getItem("form")) ;
  const match = users.find(
    (u) => u.u_email === loginemail.value && u.u_password === loginpassword.value
  );
  if (match) {
    localStorage.setItem("loggedInUser", JSON.stringify(match));
    window.location.href = "./pages/login.html";
  } else {
    document.getElementById("loginmessage").classList.remove("d-none");
    document.getElementById("loginmessage").innerHTML =
      "incorrect email or password";
  }
}
// =======================
function saywelcome() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (user && user.u_name) {
    document.getElementById("welcomename").innerHTML += user.u_name;
  }
}
  window.onload = saywelcome;