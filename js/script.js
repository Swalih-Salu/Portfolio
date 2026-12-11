// typing animation 
if (typeof Typed !== "undefined") {
var typed = new Typed(".typing",{
    strings:["","Python Developer","Web Designer"],
    typeSpeed:100,
    BackSpeed:60,
    loop:true
})
}
    

// mobile menu: open / close the side navigation
const aside = document.querySelector(".aside");
const navToggler = document.querySelector(".nav-toggler");
navToggler.addEventListener("click", () => {
    aside.classList.toggle("open");
    navToggler.classList.toggle("open");
});

// highlight the menu item of the section on screen
const navLinks = document.querySelectorAll(".aside .nav a");
function setActiveLink(id) {
    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + id);
    });
}
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        setActiveLink(link.getAttribute("href").slice(1));
        // close the menu after choosing a section on small screens
        aside.classList.remove("open");
        navToggler.classList.remove("open");
    });
});
const sections = document.querySelectorAll(".main-content section");
function updateActiveOnScroll() {
    let current = sections[0].id;
    sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= window.innerHeight / 3) {
            current = section.id;
        }
    });
    setActiveLink(current);
}
document.addEventListener("scroll", updateActiveOnScroll, true);
window.addEventListener("load", updateActiveOnScroll);

// contact form: open the visitor's email app with the message filled in
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = contactForm.elements["name"].value.trim();
    const email = contactForm.elements["email"].value.trim();
    const subject = contactForm.elements["subject"].value.trim();
    const message = contactForm.elements["message"].value.trim();
    const body = message + "\n\nFrom: " + name + " (" + email + ")";
    window.location.href = "mailto:swalih54lu@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    contactForm.reset();
});
