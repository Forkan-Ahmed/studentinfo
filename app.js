
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("studentForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const key = document.getElementById("key").value;
      const studentId = document.getElementById("studentId").value;
      const student = {
        id: studentId,
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        course: document.getElementById("course").value
      };

      let data = localStorage.getItem(key);

      if (data) {
        data = JSON.parse(data);
        // CHECK DUPLICATE ID
        const isDuplicate = data.some(s => s.id === studentId);

        if (isDuplicate) {
          alert("Student ID already exists!");
          return; // stop here
        }

        data.push(student);//append
      } else {
        data = [student];// first entry
      }

      localStorage.setItem(key, JSON.stringify(data));

      alert("Student added successfully!");

      form.reset();
    });
  }
});


// View Students
function loadStudents() {
  const key = document.getElementById("viewKey").value;
  const table = document.getElementById("studentTable");

  table.innerHTML = "";

  let data = localStorage.getItem(key);

  if (!data) {
    alert("No data found!");
    return;
  }

  data = JSON.parse(data);

  data.forEach(student => {
    const row = `
      <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.phone}</td>
        <td>${student.course}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}