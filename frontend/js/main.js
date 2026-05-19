let allModels = [];
let currentPage = 1;
const modelsPerPage = 9;

fetch("/api/models")
  .then(res => res.json())
  .then(data => {
    allModels = data;
    displayModels();
  });

function displayModels() {
  const container = document.getElementById("modelsContainer");
  container.innerHTML = "";

  const start = (currentPage - 1) * modelsPerPage;
  const end = start + modelsPerPage;

  const pageModels = allModels.slice(start, end);

  pageModels.forEach((model, i) => {
    const realIndex = start + i;

    container.innerHTML += `
      <div class="card">
        <img src="${model.thumbnail}" width="150">
        <h3>${model.name}</h3>

        <button onclick="openModel('${model._id}')">View</button>
      </div>
    `;
  });

  setupPagination();
}

function openModel(id) {
  window.location.href = "model.html?id=" + id;
}

function setupPagination() {
  const totalPages = Math.ceil(allModels.length / modelsPerPage);

  let html = "";

  if (currentPage > 1) {
    html += `<button onclick="changePage(${currentPage - 1})">⬅ Prev</button>`;
  }

  html += ` Page ${currentPage} of ${totalPages} `;

  if (currentPage < totalPages) {
    html += `<button onclick="changePage(${currentPage + 1})">Next ➡</button>`;
  }

  document.getElementById("pagination").innerHTML = html;
}

function changePage(page) {
  currentPage = page;
  displayModels();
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