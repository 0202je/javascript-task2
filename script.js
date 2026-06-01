 function addStudent() {
    let name = document.getElementById("name").value;
    let marks = document.getElementById("marks").value;

    // Validate input
    if (name === "" || marks === "") {
        alert("Please fill in both fields.");
        return;
    }
    if (marks < 0 || marks > 100) {
        alert("Marks must be between 0 and 100.");
        return;
    }
    // Determine pass or fail status
    let status;
    //check if the student has passed or failed and display the result
    if (marks >= 50) {
         status = "passed";
    } else {
        status = "failed";
    }

    let symbol;
    if (marks >= 80 && marks <= 100) {
        symbol = "Distinction";
    } else if (marks >= 65 && marks <= 79) {
        symbol = "Merit";
    } else if (marks >= 50 && marks <= 64) {
        symbol = "Pass";
    } else {
        symbol = "Fail";
    }
    
    // Create a new list item and append it to the list
    let listItem = document.createElement("li");
    listItem.textContent = `${name}`;
    document.getElementById("list").appendChild(listItem);
    let studentrecord = document.createElement("p");
    studentrecord.textContent = `${name} - ${status} - ${marks} - ${symbol}.`;
    document.getElementById("record").appendChild(studentrecord);

    document.getElementById("student-form").reset();
 } 
