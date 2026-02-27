// Welcome Text
document.addEventListener("DOMContentLoaded", function() {
    const name = prompt("Enter your name:");
    const welcome = document.getElementById("welcomeText");

    if (welcome) {
        if (name && name.trim() !== "") {
            welcome.innerText = "Hi, " + name;
        } else {
            welcome.innerText = "Hi, Guest";
        }
    }
});

// Form Validation
document.getElementById("messageForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const birthdate = document.getElementById("birthdate").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const message = document.getElementById("messageText").value;
    const result = document.getElementById("result");

    if (!name || !email || !phone || !birthdate || !gender || !message) {
        alert("All fields must be filled!");
        return;
    }

    result.innerHTML = `
        <h3>Submitted Data</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Birthdate:</strong> ${birthdate}</p>
        <p><strong>Gender:</strong> ${gender.value}</p>
        <p><strong>Message:</strong> ${message}</p>
    `;
});

// Hamburger Menu
document.querySelector(".hamburger")?.addEventListener("click", function() {
    document.querySelector(".nav-links").classList.toggle("active");
});