
    document.addEventListener("DOMContentLoaded", function () {
    const home = document.getElementById("home");
    const video = document.getElementById("home-video");
    const container = document.querySelector(".video-container");

    // Desktop: play video on hover
    home.addEventListener("mouseover", function () {
        container.classList.add("visible");
        video.play();
    });

    home.addEventListener("mouseout", function () {
        container.classList.remove("visible");
        video.pause();
    });

    // Smartphone and tablet: play video on click
    home.addEventListener("onclick", function () {
        container.classList.add("visible");
        video.play();
    });
    });


document.addEventListener("DOMContentLoaded", function () {

    const membership = document.getElementById("membership");
    const participantFields = document.getElementById("participant-fields");
    const message = document.querySelector(".further-details");

    membership.addEventListener ("change", function () {

        const fields = participantFields.querySelectorAll("input, select");

        if (membership.value === "newsletter") {

            fields.forEach(function(field) {
                field.disabled = true;
            });

            message.style.display = "none";


        } else if (membership.value === "participant") {

            fields.forEach(function(field) {
                field.disabled = false;
            });

            message.style.display = "block";

        } else {
            
            message.style.display = "none";

        }

        

    });

});
