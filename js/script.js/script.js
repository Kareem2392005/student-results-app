class Student {
  #grades;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    if (!name || name.trim() === "") {
      throw new Error("من فضلك اكتب اسم الطالب.");
    }
    this.name = name.trim();
    this.grades = [grade1, grade2, grade3];
    this.attendance = attendance;
  }

  set grades(values) {
    for (let g of values) {
      if (g === "" || g === null || g === undefined || String(g).trim() === "" || isNaN(g)) {
        throw new Error("لا تترك أي درجة فارغة.");
      }
      const num = Number(g);
      if (num < 0 || num > 100) {
        throw new Error("الدرجة لازم تكون بين 0 و 100.");
      }
    }
    this.#grades = values.map(Number);
  }

  get grades() { return this.#grades; }

  set attendance(value) {
    if (value === "" || value === null || value === undefined || String(value).trim() === "" || isNaN(value)) {
      throw new Error("لا تترك نسبة الحضور فارغة.");
    }
    const num = Number(value);
    if (num < 0 || num > 100) {
      throw new Error("نسبة الحضور لازم تكون بين 0 و 100.");
    }
    this.#attendance = num;
  }

  get attendance() { return this.#attendance; }

  getAverage() {
    const sum = this.#grades.reduce((acc, g) => acc + g, 0);
    return sum / this.#grades.length;
  }
}

const studentsList = [];

const studentNameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsListDiv = document.getElementById("studentsListDiv");
const reportBox = document.getElementById("reportBox");

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.classList.remove("d-none");
}
function hideError() {
  errorBox.classList.add("d-none");
  errorBox.textContent = "";
}

addStudentBtn.onclick = function () {
  try {
    hideError();
    const student = new Student(
      studentNameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );

    studentsList.push(student);

    if (studentsList.length === 1) studentsListDiv.innerHTML = "";
    studentsListDiv.innerHTML += `
      <div class="alert alert-success d-flex justify-content-between">
        <span><strong>${student.name}</strong></span>
        <span>المتوسط: ${student.getAverage().toFixed(2)} | الحضور: ${student.attendance}%</span>
      </div>
    `;

    studentNameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";

  } catch (error) {
    showError(error.message);
  }
};

mercyBtn.onclick = function () {
  if (studentsList.length === 0) {
    reportBox.innerHTML = `<div class="alert alert-warning">لا يوجد طلاب لمعالجتهم.</div>`;
    return;
  }

  const struggling = studentsList.filter(s => {
    const avg = s.getAverage();
    return avg >= 40 && avg <= 49;
  });

  if (struggling.length === 0) {
    reportBox.innerHTML = `<div class="alert alert-info">لا يوجد طلاب متعثرين (متوسط بين 40 و 49).</div>`;
    return;
  }

  const newAverages = struggling.map(s => s.getAverage() + 5);
  const total = newAverages.reduce((acc, avg) => acc + avg, 0);
  const generalAverage = struggling.length > 0 ? total / struggling.length : 0;

  const namesList = struggling.map(s => `<li>${s.name} - متوسطه القديم: ${s.getAverage().toFixed(2)} - بعد الرأفة: ${(s.getAverage() + 5).toFixed(2)}</li>`).join("");

  reportBox.innerHTML = `
    <div class="alert alert-success">
      <h5>تقرير لجنة الرأفة ✅</h5>
      <p><strong>عدد الطلاب المتعثرين:</strong> ${struggling.length}</p>
      <p><strong>المتوسط العام بعد الرأفة:</strong> ${generalAverage.toFixed(2)}</p>
      <ul>${namesList}</ul>
    </div>
  `;
};
