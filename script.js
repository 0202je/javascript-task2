 function addStudent() {
    let name = document.getElementById("name").value;
    let marks = document.getElementById("marks").value;

     if (name === "" ||isNaN(marks)) {
        alert("Please fill in both fields.");
        return;
    }
    if (marks < 0 || marks > 100) {
        alert("Please fill in correct marks");
        return;
    } 
 document.getElementById("student-form").reset();    
    let studentList = document.getElementById("list");
    let listItem = document.createElement("li");
    listItem.textContent = ` ${name}, ${marks}`;
    studentList.appendChild(listItem); 
 } 
if 