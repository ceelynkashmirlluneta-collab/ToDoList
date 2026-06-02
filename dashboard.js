let user = localStorage.getItem("user");

document.getElementById("user").innerText = user;

function logout() {

  localStorage.removeItem("user");

  window.location.href = "logout.html";
}