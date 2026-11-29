
/* AVENOR - Main JavaScript */
/* CSCI 1170 Assignment 2 */


/* 1. MOBILE NAVIGATION */

// Find the navigation menu
const nav = document.querySelector("#banner nav");

if (nav !== null) {

    const navList = nav.querySelector("ul");

    // Create the menu button
    const menuButton = document.createElement("button");

    menuButton.textContent = "Menu";
    menuButton.className = "mobile-menu-button";
    menuButton.type = "button";
    menuButton.setAttribute("aria-expanded", "false");

    nav.insertBefore(menuButton, navList);

    // Open and close the menu
    menuButton.addEventListener("click", function () {

        navList.classList.toggle("nav-open");

        if (navList.classList.contains("nav-open")) {
            menuButton.setAttribute("aria-expanded", "true");
        } else {
            menuButton.setAttribute("aria-expanded", "false");
        }

    });


    /* 2. LIGHT AND DARK THEME */

    const themeButton = document.createElement("button");

    themeButton.textContent = "Change Theme";
    themeButton.type = "button";
    themeButton.className = "theme-toggle";

    nav.appendChild(themeButton);

    // Load the saved theme
    let savedTheme = localStorage.getItem("avenor-theme");

    if (savedTheme === null) {
        savedTheme = "dark";
    }

    document.documentElement.setAttribute("data-theme", savedTheme);

    // Change the theme when the button is clicked
    themeButton.addEventListener("click", function () {

        let currentTheme =
            document.documentElement.getAttribute("data-theme");

        if (currentTheme === "light") {
            currentTheme = "dark";
        } else {
            currentTheme = "light";
        }

        document.documentElement.setAttribute("data-theme", currentTheme);

        // Save the selected theme
        localStorage.setItem("avenor-theme", currentTheme);

    });

}


/* 3. SHOP PAGE */

// Check if the API Library page is open
const itemsSection = document.getElementById("items");

if (itemsSection !== null) {

    const searchInput = document.getElementById("api-search");
    const sortSelect = document.getElementById("api-sort");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const loadMoreButton = document.getElementById("load-more");

    let selectedCategory = "all";
    let visibleCount = 4;

    // Create a container for API cards
    const apiContainer = document.createElement("div");

    apiContainer.className = "api-container";
    itemsSection.appendChild(apiContainer);


    /* 4. DISPLAY API CARDS */

    function displayItems() {

        // Clear the old API cards
        apiContainer.textContent = "";

        let searchText = searchInput.value.toLowerCase();
        let filteredItems = [];

        // Search and filter the APIs
        for (let item of items) {

            let categoryMatch = false;
            let searchMatch = false;

            if (selectedCategory === "all" ||
                item.category === selectedCategory) {

                categoryMatch = true;
            }

            if (item.name.toLowerCase().includes(searchText) ||
                item.description.toLowerCase().includes(searchText)) {

                searchMatch = true;
            }

            if (categoryMatch && searchMatch) {
                filteredItems.push(item);
            }

        }


        /* 5. SORT API CARDS */

        if (sortSelect.value === "az") {

            filteredItems.sort(function (a, b) {
                return a.name.localeCompare(b.name);
            });

        }

        if (sortSelect.value === "za") {

            filteredItems.sort(function (a, b) {
                return b.name.localeCompare(a.name);
            });

        }


        // Show a message if no APIs are found
        if (filteredItems.length === 0) {

            const message = document.createElement("p");
            message.textContent = "No APIs found.";

            apiContainer.appendChild(message);

        }


        /* 6. CREATE API CARDS */

        // Display only the number of APIs currently selected
        for (let i = 0; i < visibleCount && i < filteredItems.length; i++) {

            let item = filteredItems[i];

            const card = document.createElement("article");
            card.className = "api-card";


            // API image
            const image = document.createElement("img");

            image.src = item.image;
            image.alt = item.alt;

            card.appendChild(image);


            // API name
            const heading = document.createElement("h3");

            heading.textContent = item.name;
            card.appendChild(heading);


            // API category
            const category = document.createElement("p");

            category.textContent = item.category;
            card.appendChild(category);


            // API description
            const description = document.createElement("p");

            description.textContent = item.description;
            card.appendChild(description);


            // API price
            const price = document.createElement("p");

            price.textContent = "Price: Free";
            card.appendChild(price);


            // Documentation link
            const link = document.createElement("a");

            link.href = item.link;
            link.textContent = "View Documentation";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.appendChild(link);


            // Add to Bag button
            const addButton = document.createElement("button");

            addButton.textContent = "Add to Bag";
            addButton.type = "button";

            // Use the professor's bag.js function
            addButton.addEventListener("click", function () {

                addToBag(item, 1);

            });

            card.appendChild(addButton);


            // Add the card to the page
            apiContainer.appendChild(card);

        }


        // Show Load More only when more APIs are available
        if (loadMoreButton !== null) {

            if (visibleCount >= filteredItems.length) {
                loadMoreButton.hidden = true;
            } else {
                loadMoreButton.hidden = false;
            }

        }

    }


    /* 7. LOAD MORE */

    if (loadMoreButton !== null) {

        loadMoreButton.addEventListener("click", function () {

            visibleCount = visibleCount + 4;

            displayItems();

        });

    }


    /* 8. SEARCH */

    searchInput.addEventListener("input", function () {

        visibleCount = 4;
        displayItems();

    });


    /* 9. CATEGORY FILTERS */

    for (let button of filterButtons) {

        button.addEventListener("click", function () {

            selectedCategory = button.dataset.category;

            // Remove the active class from all buttons
            for (let filter of filterButtons) {

                filter.classList.remove("active");
                filter.setAttribute("aria-pressed", "false");

            }

            // Highlight the selected button
            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            visibleCount = 4;
            displayItems();

        });

    }


    /* 10. SORTING */

    sortSelect.addEventListener("change", function () {

        visibleCount = 4;
        displayItems();

    });


    // Display APIs when the page opens
    displayItems();

}
