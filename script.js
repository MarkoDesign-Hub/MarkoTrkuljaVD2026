const mobileMenuButton = document.getElementById("mobileMenuButton");
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuLinks = document.querySelectorAll(".mobile-menu a");

function toggleMobileMenu() {

    const isOpen = mobileMenu.classList.toggle("active");

    mobileMenuButton.classList.toggle("active");

    document.body.classList.toggle("menu-open");

    mobileMenuButton.setAttribute(
        "aria-expanded",
        isOpen
    );
}


mobileMenuButton.addEventListener("click", toggleMobileMenu);


mobileMenuLinks.forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

        mobileMenuButton.classList.remove("active");

        document.body.classList.remove("menu-open");

        mobileMenuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});