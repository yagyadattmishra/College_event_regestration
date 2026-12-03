// Select the form
const form = document.getElementById("registrationForm");

// Add submit event listener
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const eventName = document.getElementById("event").value;

    const year = document.querySelector(
        'input[name="year"]:checked'
    );

    const message = document.getElementById("message");

    // Check empty fields
    if (!name || !email || !mobile || !eventName || !year) {

        message.style.color = "red";
        message.innerHTML = "Please fill all fields!";

    } else {

        message.style.color = "green";

        message.innerHTML =
            "Registration successful for " + name;

        // Reset form
        form.reset();

    }

});