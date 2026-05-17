function login() {
    let email = document.getElementById("email").value;
    let role = document.getElementById("role").value;

    if (!email) {
        alert("Enter email");
        return;
    }

    localStorage.setItem("email", email);
    localStorage.setItem("role", role);

    if (role === "employee") {
        window.location.href = "employee.html";
    }
    else if (role === "manager") {
        window.location.href = "manager.html";
    }
    else {
        window.location.href = "admin.html";
    }
}