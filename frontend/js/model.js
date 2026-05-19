const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch("/api/models")
  .then(res => res.json())
  .then(data => {

    const model = data.find(m => m._id === id);

    if (!model) {
      document.getElementById("modelDetail").innerHTML = "Model not found";
      return;
    }

    document.getElementById("modelDetail").innerHTML = `
      <h2>${model.name}</h2>
      <img src="${model.thumbnail}" width="300">

      <br><br>

      <button onclick="window.open('${model.video}')">🎬 Watch</button>
      <button onclick="downloadModel('${model.file}', '${model.type}')">⬇ Download</button>
    `;
  });

function downloadModel(file, type) {
  const isLoggedIn = localStorage.getItem("loggedIn");
if (type === "premium" && isLoggedIn !== "true") {
  alert("Login required 🔒");

  localStorage.setItem("redirectAfterLogin", window.location.pathname);

  window.location.href = "/login";
}
}

function updateAuthUI() {
  const isLoggedIn = localStorage.getItem("loggedIn");
  const authBtn = document.getElementById("authBtn");

  if (isLoggedIn === "true") {
    authBtn.innerHTML = `<button onclick="logout()">Logout</button>`;
  } else {
    authBtn.innerHTML = `<a href="/login">Login</a>`;
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.reload();
}

updateAuthUI();
