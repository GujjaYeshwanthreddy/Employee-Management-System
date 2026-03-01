const apiUrl = "http://localhost:8080/api/employees";
const form = document.getElementById("employeeForm");
const tableBody = document.querySelector("#employeeTable tbody");

function fetchEmployees() {
    fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
        tableBody.innerHTML = "";
        data.forEach(emp => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.email}</td>
                <td>${emp.department}</td>
                <td>${emp.position}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="editEmployee(${emp.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="deleteEmployee(${emp.id})">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("empId").value;
    const employee = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        position: document.getElementById("position").value
    };
    if(id) {
        fetch(`${apiUrl}/${id}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(employee)
        }).then(() => { fetchEmployees(); form.reset(); });
    } else {
        fetch(apiUrl, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(employee)
        }).then(() => { fetchEmployees(); form.reset(); });
    }
});

function editEmployee(id) {
    fetch(`${apiUrl}`)
    .then(res => res.json())
    .then(data => {
        const emp = data.find(e => e.id === id);
        document.getElementById("empId").value = emp.id;
        document.getElementById("name").value = emp.name;
        document.getElementById("email").value = emp.email;
        document.getElementById("department").value = emp.department;
        document.getElementById("position").value = emp.position;
    });
}

function deleteEmployee(id) {
    fetch(`${apiUrl}/${id}`, { method: "DELETE" })
    .then(() => fetchEmployees());
}

fetchEmployees();