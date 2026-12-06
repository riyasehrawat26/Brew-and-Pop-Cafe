// Mobile menu: show or hide the links
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("open");
});

// Form check: only the contact page has this form
const contactForm = document.getElementById("contact-form");

if (contactForm !== null) {
    contactForm.addEventListener("submit", function (e) {
        const name = document.getElementById("name").value.trim();
        const message = document.getElementById("message").value.trim();
        const guests = document.getElementById("guests").value;
        const formMessage = document.getElementById("form-message");
        const action = contactForm.getAttribute("action");

        let error = "";

        if (name.length < 2) {
            error = "Please enter your name.";
        } else if (message.length === 0) {
            error = "Please enter a message.";
        } else if (guests !== "" && (parseInt(guests) < 1 || parseInt(guests) > 20)) {
            error = "Guests must be between 1 and 20.";
        } else if (action.indexOf("TO-REPLACE") !== -1) {
            error = "This form is not connected yet.";
        }

        // Stop the form only when there is a problem
        if (error !== "") {
            e.preventDefault();
        }

        formMessage.textContent = error;
    });
}
