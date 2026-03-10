// Handle login form
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username && password) {
    localStorage.setItem("username", username);
    window.location.href = "dashboard.html";
  } else {
    alert("Please enter username and password!");
  }
});
