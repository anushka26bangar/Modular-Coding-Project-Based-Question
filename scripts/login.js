document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("No account found. Signup first!");
    return;
  }

  if (email === user.email && password === user.password) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "todos.html";
  } else {
    alert("Wrong email or password!");
  }
});
