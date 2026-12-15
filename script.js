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

exploreButton.addEventListener("click",function(event){
    const toysSection = document.getElementById("Traditional Toys");

    if(toysSection){
        event.preventDefault();
        toysSection.scrollIntoView({
            behavior: "smooth"
        });
    }
});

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
