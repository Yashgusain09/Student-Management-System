const API = "http://localhost:3000/students";

let allStudents = [];

const studentForm = document.getElementById("studentForm");
const searchInput = document.getElementById("searchInput");
const formMessage = document.getElementById("formMessage");
const totalStudents = document.getElementById("totalStudents");
const addBtn = document.getElementById("addBtn");
const btnText = addBtn.querySelector(".btn-text");
const btnLoader = addBtn.querySelector(".btn-loader");
const studentTable = document.getElementById("studentTable");
const emptyState = document.getElementById("emptyState");

function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = "form-message " + type;
    formMessage.hidden = false;
    setTimeout(() => { formMessage.hidden = true; }, 3000);
}

function setLoading(loading) {
    btnText.hidden = loading;
    btnLoader.hidden = !loading;
    addBtn.disabled = loading;
}

function updateStats(count) {
    totalStudents.textContent = count;
}

function renderStudents(students) {
    const tbody = studentTable.querySelector("tbody") || studentTable;
    if (tbody.tagName !== "TBODY") {
        studentTable.innerHTML = `<thead><tr><th>ID</th><th>Name</th><th>Course</th><th>Actions</th></tr></thead><tbody></tbody>`;
    }
    const tbodyEl = studentTable.querySelector("tbody");
    tbodyEl.innerHTML = "";

    if (students.length === 0) {
        emptyState.hidden = false;
        studentTable.style.display = "none";
    } else {
        emptyState.hidden = true;
        studentTable.style.display = "";
    }

    students.forEach((student, index) => {
        const tr = document.createElement("tr");
        tr.style.animationDelay = `${index * 0.05}s`;
        tr.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.course}</td>
            <td>
                <div class="actions-cell">
                    <button class="btn btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
                </div>
            </td>
        `;
        tbodyEl.appendChild(tr);
    });
}

async function loadStudents() {
    try {
        const res = await fetch(API);
        allStudents = await res.json();
        updateStats(allStudents.length);
        renderStudents(allStudents);
    } catch (err) {
        showMessage("Failed to load students", "error");
    }
}

async function addStudent(e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();

    if (!name || !course) {
        showMessage("Please fill all fields", "error");
        return;
    }

    setLoading(true);
    try {
        await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, course })
        });
        studentForm.reset();
        showMessage("Student added successfully!", "success");
        loadStudents();
    } catch (err) {
        showMessage("Failed to add student", "error");
    } finally {
        setLoading(false);
    }
}

async function deleteStudent(id) {
    try {
        await fetch(API + "/" + id, { method: "DELETE" });
        showMessage("Student deleted", "success");
        loadStudents();
    } catch (err) {
        showMessage("Failed to delete student", "error");
    }
}

searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = allStudents.filter(
        s => s.name.toLowerCase().includes(query) || s.course.toLowerCase().includes(query)
    );
    renderStudents(filtered);
});

studentForm.addEventListener("submit", addStudent);

loadStudents();
