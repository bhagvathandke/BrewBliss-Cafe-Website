
// =================================
// 1. AUTOMATIC COPYRIGHT YEAR
// =================================

const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =================================
// 2. MENU CATEGORY FILTER
// =================================

const filterButtons = document.querySelectorAll(".filter-btn");

const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get selected category
        const selectedCategory = button.getAttribute("data-filter");

        // Remove active class from all buttons
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Show matching menu items
        menuItems.forEach(function(item) {

            const itemCategory = item.getAttribute("data-category");

            if (selectedCategory === "all" ||
                selectedCategory === itemCategory) {

                item.style.display = "";

            } else {

                item.style.display = "none";

            }

        });

    });

});
