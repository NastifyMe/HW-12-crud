
const API_URL = "http://localhost:3000/students";

const getStudentsBtn = document.getElementById("get-students-btn");
const table = document.getElementById('students-table').querySelector('tbody');
const form = document.getElementById("add-student-form");

// Функція для отримання всіх студентів

function getStudents() {
  fetch(API_URL)
    .then((res) => res.json())
    .then((students) => {
      renderStudents(students);
    });
}

// Функція для відображення студентів у таблиці

function renderStudents(students) {
  table.innerHTML = "";

  students.forEach((student) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.course}</td>
        <td>${student.skills.join(", ")}</td>
        <td>${student.email}</td>
        <td>${student.isEnrolled ? '✅' : '❌'}</td>
      <td>
      <button onclick="updateStudent('${student.id}')">Оновити</button>
      <button onclick="deleteStudent('${student.id}')">Видалити</button>   
      </td>`;
        
      table.appendChild(tr)

  });
}

// Функція для додавання нового студента

function addStudent(e) {
    e.preventDefault()

    const newStudent = {
        name: document.getElementById('name').value,
        age: Number(document.getElementById('age').value),
        course: document.getElementById('course').value,
        skills: document.getElementById('skills').value
        .split(',')
        .map(skill => skill.trim()),
        email: document.getElementById('email').value,
        isEnrolled: document.getElementById('isEnrolled').checked
    }

    fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newStudent)
    })
    .then(() => {
        form.reset()
        getStudents()
    })
}

// Функція для оновлення студента

function updateStudent(id) {
    const newName = prompt("Введіть нове ім'я")

    if (!newName) return

    fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: newName
        })
    })
    .then(() => {
        getStudents()
    })
}

// Функція для видалення студента

function deleteStudent(id) {
    const conf = confirm('Ви впевнені, що хочете видалити студента?')

    if (!conf) return

    fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    })
    .then(() => {
        getStudents()
    })
}

getStudentsBtn.addEventListener('click', getStudents)
form.addEventListener('submit', addStudent)