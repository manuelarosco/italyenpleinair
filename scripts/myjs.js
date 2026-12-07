
    document.addEventListener("DOMContentLoaded", function () {
    const home = document.getElementById("home");
    const video = document.getElementById("home-video");
    const container = document.querySelector(".video-container");

    // Desktop: play video on hover
    home.addEventListener("mouseenter", function () {
        container.classList.add("visible");
        video.play();
    });

    home.addEventListener("mouseleave", function () {
        container.classList.remove("visible");
        video.pause();
    });

    // Smartphone and tablet: play video on click
    home.addEventListener("click", function () {
        container.classList.add("visible");
        video.play();
    });
    });