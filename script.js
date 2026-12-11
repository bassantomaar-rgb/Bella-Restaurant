// Reservation Form

const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {

    reservationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const guests = document.getElementById("guests").value;
        const message = document.getElementById("reservationMessage");

        if (guests <= 0) {
            message.textContent = "Please enter a valid number of guests.";
            return;
        }

        message.textContent = "Thank you " + name + "! Your reservation has been confirmed.";

        reservationForm.reset();

    });

}// Contact Form

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value;
        const response = document.getElementById("contactResponse");

        response.textContent = "Thank you " + name + "! Your message has been sent successfully.";

        contactForm.reset();

    });

}// Menu Filter

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const category = button.getAttribute("data-filter");

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        menuCards.forEach(function(card) {

            if (category === "all" || card.getAttribute("data-category") === category) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});