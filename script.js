// Login
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  if (username === "admin" && password === "admin123") {
    window.location.href = "main.html";
  } else {
    alert("Invalid login");
  }
}

// Load issues
async function loadIssues(type = "all") {
  setActiveTab(type);
  document.getElementById("loading").style.display = "block";
  const res = await fetch(
    "https://phi-lab-server.vercel.app/api/v1/lab/issues",
  );
  const data = await res.json();
  let issues = data.data;
  if (type === "open") issues = issues.filter((i) => i.status === "open");
  if (type === "closed") issues = issues.filter((i) => i.status === "closed");
  displayIssues(issues);
  document.getElementById("loading").style.display = "none";
}

// Display issues
function displayIssues(issues) {
  const container = document.getElementById("issues-container");
  container.innerHTML = "";
  issues.forEach((issue) => {
    const div = document.createElement("div");
    div.className = `issue-card ${issue.status}`;
    div.innerHTML = `
            <h3>${issue.title}</h3>
            <p>${issue.description}</p>
            <p>Status: ${issue.status}</p>
            <p>Author: ${issue.author}</p>
            <p>Priority: ${issue.priority}</p>
            <p>Label: ${issue.label}</p>
            <p>Created: ${issue.createdAt}</p>
        `;
    div.onclick = () => showModal(issue);
    container.appendChild(div);
  });
}

// Search issues
async function searchIssues() {
  const text = document.getElementById("searchInput").value;
  const res = await fetch(
    `https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`,
  );
  const data = await res.json();
  displayIssues(data.data);
}

// Modal
function showModal(issue) {
  const modal = document.getElementById("modal");
  const body = document.getElementById("modalBody");
  body.innerHTML = `
        <h2>${issue.title}</h2>
        <p>${issue.description}</p>
        <p>Status: ${issue.status}</p>
        <p>Author: ${issue.author}</p>
        <p>Priority: ${issue.priority}</p>
        <p>Label: ${issue.label}</p>
        <p>Created At: ${issue.createdAt}</p>
    `;
  modal.style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// Active Tab Highlight
function setActiveTab(type) {
  const allBtn = document.getElementById("allBtn");
  const openBtn = document.getElementById("openBtn");
  const closedBtn = document.getElementById("closedBtn");
  allBtn.classList.remove("active");
  openBtn.classList.remove("active");
  closedBtn.classList.remove("active");
  //   .tabs button {
  //   padding: 10px 20px;
  //   margin: 5px;
  //   border: none;
  //   border-radius: 5px;
  //   cursor: pointer;
  //   background: #e0e0e0;
  // }
  allBtn.style.background = "";
  if (type === "all") {
    document.getElementById("allBtn").classList.add("active");
  } else if (type === "open") {
    document.getElementById("openBtn").classList.add("active");
  } else if (type === "closed") {
    document.getElementById("closedBtn").classList.add("active");
  }
}

// Initial load
loadIssues();
