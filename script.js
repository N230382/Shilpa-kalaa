const menuOpen = document.getElementById("menu-open");
const menuClose = document.getElementById("menu-close");
const sideMenu = document.getElementById("side-menu");
const overlay = document.getElementById("overlay");
const exploreButton = document.querySelector(".hero-button");

function openMenu(){
    sideMenu.classList.add("active");
    overlay.classList.add("active");
    sideMenu.setAttribute("arial-hidden", "false");
}

function closeMenu() {
    sideMenu.classList.remove("active");
    overlay.classList.remove("active");
    sideMenu.setAttribute("aria-hidden", "true");
}

// Click menu icon
menuOpen.addEventListener("click", openMenu);

// Click close icon
menuClose.addEventListener("click", closeMenu);

// Click outside menu
overlay.addEventListener("click", closeMenu);

// Close menu using Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});

if(exploreButton){
    exploreButton.addEventListener("click",function(event){
        const toysSection = document.getElementById("Traditional Toys");

        if(toysSection){
            event.preventDefault();
            toysSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}
const menuLinks = document.querySelectorAll(".side-menu a");

menuLinks.forEach(function(link){
    link.addEventListener("click", function(){
        closeMenu();
    });
});




// BACKGROUND MUSIC

const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");

if (music && musicButton) {

    // Try autoplay when website opens
    music.play().catch(function () {
        console.log("Autoplay blocked. Click the music button.");
    });

    // Music ON / OFF
    musicButton.addEventListener("click", function () {
        console.log("Clicked!Paused:",music.paused);
        if (music.paused) {
            music.play().catch(function (error) {
                console.log("Unable to play music:", error);
            });
        } else {
            music.pause();
        }

    });

    // Update icon when music starts
    music.addEventListener("play", function () {
        musicButton.innerHTML = '<i class="fi fi-rr-volume"></i>';
        musicButton.setAttribute("aria-label", "Pause music");
    });

    // Update icon when music pauses
    music.addEventListener("pause", function () {
        musicButton.innerHTML = '<i class="fi fi-rr-volume-slash"></i>';
        musicButton.setAttribute("aria-label", "Play music");
    });

}


/* =================================
   SHOP PAGE - CATEGORY SEARCH
================================= */

const categorySearch = document.getElementById("category-search");
const categoryContainer = document.getElementById("category-container");
const searchButton = document.querySelector(".shop-search button");

if (categorySearch && categoryContainer) {

    const categoryCards = categoryContainer.querySelectorAll(".category-card");

    // Create a message for when no category matches
    const noResults = document.createElement("p");
    noResults.className = "no-results";
    noResults.textContent = "No matching craft category found.";
    noResults.style.display = "none";

    categoryContainer.after(noResults);

    function searchCategories() {

        const searchText = categorySearch.value.toLowerCase().trim();

        let matchFound = false;

        categoryCards.forEach(card => {

            const categoryName = card.querySelector("h3").textContent.toLowerCase();

            if (categoryName.includes(searchText)) {

                card.style.display = "";
                matchFound = true;

            } else {

                card.style.display = "none";

            }

        });

        noResults.style.display = matchFound ? "none" : "block";
    }

    // Search while typing
    categorySearch.addEventListener("input", searchCategories);

    // Search when clicking the search button
    if (searchButton) {
        searchButton.addEventListener("click", searchCategories);
    }

}


// HERITAGE GALLERY - EXPLORE MORE

document.querySelectorAll(".craft-stories").forEach(gallery => {

    const cards = gallery.querySelector(".craft-card-container");
    const exploreButton = gallery.querySelector(".explore-more-btn");

    if (!cards || !exploreButton) return;

    exploreButton.addEventListener("click", () => {

        if (cards.scrollLeft + cards.clientWidth >= cards.scrollWidth + 5) {

            // Return to the beginning
            cards.scrollTo({
                left: 0,
                behavior: "smooth"
            });

        } else {

            // Move to the next set of cards
            cards.scrollBy({
                left: cards.clientWidth,
                behavior: "smooth"
            });

        }

    });

});
