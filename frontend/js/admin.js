console.log("ADMIN JS LOADED");

// UPLOAD
async function uploadModel() {
  console.log("BUTTON CLICKED");

  const name = document.getElementById("name").value;
  const type = document.getElementById("type").value;
  const thumbnail = document.getElementById("thumbnail").value;
  const video = document.getElementById("video").value;
  const file = document.getElementById("file").value;

  if (!name || !thumbnail || !file) {
    alert("Fill all fields ❌");
    return;
  }

  try {
    const res = await fetch("/api/models", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, type, thumbnail, video, file })
    });

    const data = await res.json();

    alert(data.message);

    loadModels();

  } catch (err) {
    console.error("UPLOAD ERROR:", err);
  }
}

// LOAD MODELS
async function loadModels() {
  const res = await fetch("/api/models");
  const data = await res.json();

  const list = document.getElementById("adminList");
  list.innerHTML = "";

  data.forEach((m) => {
    list.innerHTML += `
      <div>
        ${m.name}
        <button onclick="deleteModel('${m._id}')">Delete</button>
        <button onclick="editModel('${m._id}')">Edit</button>
      </div>
    `;
  });
}

// DELETE
async function deleteModel(id) {
  await fetch("/api/models/" + id, { method: "DELETE" });
  loadModels();
}

// EDIT
async function editModel(id) {
  const name = prompt("New name:");
  const type = prompt("Type:");

  await fetch("/api/models/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      type,
      thumbnail: "",
      video: "",
      file: ""
    })
  });

  loadModels();
}

loadModels();