// Side Menu

const menuOpen = document.getElementById("menu-open");
const menuClose = document.getElementById("menu-close");
const sideMenu = document.getElementById("side-menu");
const overlay = document.getElementById("overlay");

if (menuOpen && sideMenu && overlay) {
    menuOpen.addEventListener("click", function () {
        sideMenu.classList.add("active");
        overlay.classList.add("active");
    });
}

function closeMenu() {
    if (sideMenu && overlay) {
        sideMenu.classList.remove("active");
        overlay.classList.remove("active");
    }
}

if (menuClose) {
    menuClose.addEventListener("click", closeMenu);
}

if (overlay) {
    overlay.addEventListener("click", closeMenu);
}

document.querySelectorAll(".side-menu a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});


// Background Music

const music = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");

if (music && musicToggle) {
    musicToggle.addEventListener("click", function () {

        if (music.paused) {
            music.play();
        } else {
            music.pause();
        }

    });
}


// Contact Form

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contact-name").value;
        const email = document.getElementById("contact-email").value;
        const subject = document.getElementById("contact-subject").value;
        const message = document.getElementById("contact-message").value;

        const receiverEmail = "hello@shilpakalaa.com";

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(
            "Name: " + name + "\n" +
            "Email: " + email + "\n\n" +
            "Message:\n" + message
        );

        const mailLink =
            "mailto:" + receiverEmail +
            "?subject=" + emailSubject +
            "&body=" + emailBody;

        window.location.href = mailLink;

    });

}