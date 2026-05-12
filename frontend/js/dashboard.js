const API = "http://localhost:5000/api/affirmations";
const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "./login.html";
}

const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`
};

const container = document.getElementById("affirmationsContainer");

// LOAD
async function loadDashboard() {
  const res = await fetch(API, { headers });
  const data = await res.json();

  document.getElementById("totalCount").innerText = data.length;

  render(data);
}

// RENDER
function render(list) {
  container.innerHTML = "";

  list.reverse().forEach(item => {
    const card = document.createElement("div");

    card.className = "glass p-6 rounded-2xl";

    card.innerHTML = `
      <p class="text-violet-400">${item.mood}</p>
      <h2 class="text-xl font-bold">${item.text}</h2>

      <div class="flex gap-2 mt-4">
        <button onclick="edit('${item.id}', '${item.text}', '${item.mood}')"
        class="bg-blue-500 px-3 py-1 rounded">
          Edit
        </button>

        <button onclick="removeItem('${item.id}')"
        class="bg-red-500 px-3 py-1 rounded">
          Delete
        </button>
      </div>
    `;

    container.appendChild(card);
  });
}

// CREATE
document.getElementById("affirmationForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const text = document.getElementById("affirmationText").value;
  const mood = document.getElementById("mood").value;

  await fetch(API, {
    method: "POST",
    headers,
    body: JSON.stringify({ text, mood })
  });

  e.target.reset();
  loadDashboard();
});

// DELETE
async function removeItem(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE",
    headers
  });

  loadDashboard();
}

// EDIT
async function edit(id, text, mood) {
  const newText = prompt("Edit:", text);
  const newMood = prompt("Mood:", mood);

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers,
    body: JSON.stringify({ text: newText, mood: newMood })
  });

  loadDashboard();
}

document.addEventListener("DOMContentLoaded", () => {
    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("token");
            window.location.href = "./login.html";
        });
    }
});

// INIT
loadDashboard();