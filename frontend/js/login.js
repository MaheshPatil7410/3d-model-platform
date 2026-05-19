document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("No user found ❌");
    return;
  }

  if (user.email === email && user.password === password) {
    localStorage.setItem("loggedIn", "true");

    alert("Login Successful ✅");
    window.location.href = "/";
  } else {
    alert("Wrong credentials ❌");
  }
});