// Student records are stored in this browser using LocalStorage.
let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");

function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents(filter = "") {
  studentList.innerHTML = "";
  const query = filter.trim().toLowerCase();

  const filtered = students
    .map((student, index) => ({ student, index }))
    .filter(({ student }) =>
      student.name.toLowerCase().includes(query) ||
      student.roll.toLowerCase().includes(query)
    );

  filtered.forEach(({ student, index }) => {
    const row = document.createElement("tr");
    [student.name, student.roll, student.course, student.email, student.marks]
      .forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });

    const actions = document.createElement("td");
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit-btn";
    editButton.addEventListener("click", () => editStudent(index));

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", () => deleteStudent(index));

    actions.append(editButton, deleteButton);
    row.appendChild(actions);
    studentList.appendChild(row);
  });

  document.getElementById("totalStudents").textContent = students.length;
  const average = students.length
    ? students.reduce((sum, student) => sum + student.marks, 0) / students.length
    : 0;
  document.getElementById("averageMarks").textContent = average.toFixed(2);
  document.getElementById("emptyMessage").hidden = filtered.length > 0;
}

studentForm.addEventListener("submit", event => {
  event.preventDefault();

  const student = {
    name: document.getElementById("name").value.trim(),
    roll: document.getElementById("roll").value.trim(),
    course: document.getElementById("course").value.trim(),
    email: document.getElementById("email").value.trim(),
    marks: Number(document.getElementById("marks").value)
  };

  if (!student.name || !student.roll || !student.course || !student.email ||
      !Number.isFinite(student.marks) || student.marks < 0 || student.marks > 100) {
    alert("Please enter valid details. Marks must be between 0 and 100.");
    return;
  }

  const duplicate = students.some((item, index) =>
    item.roll.toLowerCase() === student.roll.toLowerCase() && index !== editIndex
  );
  if (duplicate) {
    alert("This roll number already exists.");
    return;
  }

  if (editIndex === -1) {
    students.push(student);
    alert("Student added successfully!");
  } else {
    students[editIndex] = student;
    alert("Student updated successfully!");
  }

  saveStudents();
  studentForm.reset();
  editIndex = -1;
  document.getElementById("formTitle").textContent = "Add New Student";
  document.getElementById("submitBtn").textContent = "Add Student";
  displayStudents(searchInput.value);
});

function editStudent(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("roll").value = student.roll;
  document.getElementById("course").value = student.course;
  document.getElementById("email").value = student.email;
  document.getElementById("marks").value = student.marks;
  editIndex = index;
  document.getElementById("formTitle").textContent = "Update Student";
  document.getElementById("submitBtn").textContent = "Update Student";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteStudent(index) {
  if (confirm("Are you sure you want to delete this student?")) {
    students.splice(index, 1);
    saveStudents();
    displayStudents(searchInput.value);
  }
}

searchInput.addEventListener("input", () => displayStudents(searchInput.value));
displayStudents();
