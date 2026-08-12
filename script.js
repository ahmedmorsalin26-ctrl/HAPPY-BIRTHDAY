// Welcome Message
window.addEventListener("load", () => {
    setTimeout(() => {
        alert("🎉 Happy Birthday Nazifa! 🎂");
    }, 500);
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Birthday Button
const btn = document.querySelector(".btn-danger");

if (btn) {
    btn.addEventListener("click", () => {

        btn.innerHTML = "🎂 Have a Wonderful Birthday! 🎉";
        btn.classList.remove("btn-danger");
        btn.classList.add("btn-success");

        document.body.style.background = "#fff5f8";

    });
}

// Gallery Hover Effect
const images = document.querySelectorAll("#gallery img");

images.forEach(img => {

    img.addEventListener("mouseenter", () => {
        img.style.transform = "scale(1.08) rotate(2deg)";
    });

    img.addEventListener("mouseleave", () => {
        img.style.transform = "scale(1) rotate(0deg)";
    });

});

// Fade-in Animation
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll("section").forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all .8s ease";

    observer.observe(section);

});