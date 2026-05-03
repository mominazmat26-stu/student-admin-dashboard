let students = [];

function addStudent() {
    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    if(name === "" || course === "") return;

    students.push({name, course});
    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
}

function displayStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.course}</td>
                <td><button onclick="deleteStudent(${index})">Delete</button></td>
            </tr>
        `;
    });

    document.getElementById("total").innerText = students.length;
    document.getElementById("active").innerText = students.length;
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}

/* SWITCH SECTIONS */
function showSection(section) {
    document.getElementById("adminSection").style.display = "none";
    document.getElementById("studentSection").style.display = "none";

    if(section === "admin") {
        document.getElementById("adminSection").style.display = "block";
    } else {
        document.getElementById("studentSection").style.display = "block";
    }
}

/* ATTENDANCE */
function markAttendance() {
    document.getElementById("attendanceMsg").innerText = "Attendance Marked!";
}