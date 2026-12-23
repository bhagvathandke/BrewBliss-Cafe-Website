
/* =========================================
   1. AUTOMATIC COPYRIGHT YEAR
========================================= */

const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


 /*text animated*/

 const typingText = document.getElementById("typingText");

if (typingText) {
    const words = [
        "Perfect Coffee.",
        "Delicious Moments."
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent = currentWord.substring(0, charIndex);

        let speed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentWord.length) {
            speed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 500;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}

/* =========================================
   2. MENU CATEGORY FILTER
========================================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedCategory = button.getAttribute("data-filter");

        // Update active filter button
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filter menu cards
        menuItems.forEach(function(item) {

            const itemCategory = item.getAttribute("data-category");

            if (
                selectedCategory === "all" ||
                selectedCategory === itemCategory
            ) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }

        });

    });

});


/* =========================================
   3. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function(entries, observer) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function(element) {
        revealObserver.observe(element);
    });

} else {

    // Fallback for older browsers
    revealElements.forEach(function(element) {
        element.classList.add("show");
    });

}


/* =========================================
   4. CONTACT FORM VALIDATION
========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");
    const formMessage = document.getElementById("formMessage");

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Remove previous validation states
        const inputs = [
            nameInput,
            emailInput,
            subjectInput,
            messageInput
        ];

        inputs.forEach(function(input) {
            input.classList.remove("is-valid", "is-invalid");
        });

        formMessage.textContent = "";

        let isValid = true;

        // Validate name
        if (nameInput.value.trim().length < 2) {
            nameInput.classList.add("is-invalid");
            isValid = false;
        } else {
            nameInput.classList.add("is-valid");
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(emailInput.value.trim())) {
            emailInput.classList.add("is-invalid");
            isValid = false;
        } else {
            emailInput.classList.add("is-valid");
        }

        // Validate subject
        if (subjectInput.value.trim().length < 3) {
            subjectInput.classList.add("is-invalid");
            isValid = false;
        } else {
            subjectInput.classList.add("is-valid");
        }

        // Validate message
        if (messageInput.value.trim().length < 10) {
            messageInput.classList.add("is-invalid");
            isValid = false;
        } else {
            messageInput.classList.add("is-valid");
        }

        // Stop submission if invalid
        if (!isValid) {

            formMessage.textContent =
                "Please correct the highlighted fields and try again.";

            formMessage.style.color = "#b42318";

            return;
        }

        // Show demo success message
        const customerName = nameInput.value.trim();

        formMessage.textContent =
            `Thank you, ${customerName}! Your message has been submitted successfully in this demo.`;

        formMessage.style.color = "green";

        // Clear form
        contactForm.reset();

        // Remove validation styles
        inputs.forEach(function(input) {
            input.classList.remove("is-valid", "is-invalid");
        });

    });

}
