let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents() {

    const table = document.getElementById("studentsTable");

    table.innerHTML = "";

    students.forEach((student, index) => {

        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.id}</td>
                <td>
                    <button class="delete-btn" onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });
}

function addStudent() {

    const name = document.getElementById("studentName").value.trim();

    const id = document.getElementById("studentID").value.trim();

    if (name === "" || id === "") {
        alert("Please enter student name and ID");
        return;
    }

    students.push({ name, id });

    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("studentName").value = "";

    document.getElementById("studentID").value = "";

    displayStudents();
}

function deleteStudent(index) {

    students.splice(index, 1);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
}

displayStudents();