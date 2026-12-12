// Main JavaScript 

// Wait until the HTML document has been completely loaded
document.addEventListener("DOMContentLoaded", function() {

	// Select the homepage section, the background video and its container
	const home = document.getElementById("home");
	const video = document.getElementById("home-video");
	const container = document.querySelector(".video-container");

	// Desktop: show and play the video when the mouse enters the home section
	home.addEventListener("mouseenter", function() {

		// Add the "visible" class to display the video
		container.classList.add("visible");
		// Start playing the video
		video.play();
	});

	// Desktop: hide and pause the video when the mouse leaves the home section
	home.addEventListener("mouseleave", function() {
		// Remove the "visible" class to hide the video
		container.classList.remove("visible");

		// Pause the video
		video.pause();
	});

	// Mobile and tablet: show and play the video when the user clicks or taps the home section
	home.addEventListener("click", function() {

		// Add the "visible" class to display the video
		container.classList.add("visible");

		// Start playing the video
		video.play();
	});
});


document.addEventListener("DOMContentLoaded", function() {


	// Select the membership dropdown menu, the participant fields and the additional information message
	const membership = document.getElementById("membership");
	const participantFields = document.getElementById("participant-fields");
	const message = document.querySelector(".further-details");

	// Listen for changes in the membership dropdown menu
	membership.addEventListener("change", function() {

		// Select all input and select elements inside the participant fields section
		const fields = participantFields.querySelectorAll("input, select");


		// If the user selects the Newsletter option
		if (membership.value === "newsletter") {

			// Disable all participant membership fields
			fields.forEach(function(field) {
				field.disabled = true;
			});
			// Hide the additional membership information
			message.style.display = "none";

			// If the user selects the Participant Membership option
		} else if (membership.value === "participant") {

			// Enable all participant membership fields
			fields.forEach(function(field) {
				field.disabled = false;
			});
			// Display the additional membership information
			message.style.display = "block";

		}


	});

});