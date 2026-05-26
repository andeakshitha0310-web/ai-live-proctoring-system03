const socket = io("http://localhost:5000");

const messages =
document.getElementById("messages");

// Join Exam
function joinExam() {

    const studentName =
    document.getElementById("studentName").value;

    socket.emit("studentJoined", {
        name: studentName
    });
}

// Send Activity
function sendActivity() {

    socket.emit(
        "examActivity",
        "Student activity detected"
    );
}

// Receive Notifications
socket.on("notification", (message) => {

    const li = document.createElement("li");

    li.textContent = message;

    messages.appendChild(li);
});

// Receive Activity Updates
socket.on("activityUpdate", (message) => {

    const li = document.createElement("li");

    li.textContent = message;

    messages.appendChild(li);
});