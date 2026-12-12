// Dark Mode JavaScript

// Cookie helpers
//Function to create and save a cookie
function setCookie(name, value, days) {
	// Initialize the expiration date
	var expires = "";
	// If a number of days is specified, calculate the expiration date
	if (days) {
		var date = new Date();

		date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
		expires = "; expires=" + date.toUTCString();
	}

	// Save the cookie with its name, encoded value, expiration date and path
	document.cookie = name + "=" + encodeURIComponent(value) + expires + "; path=/";
}

// Function to retrieve a cookie by its name

function getCookie(name) {
	var nameEQ = name + "=";

	// ca will be a list of cookie values: the cookie is split at each ;
	var ca = document.cookie.split(';');

	for (var i = 0; i < ca.length; i++) {
		var c = ca[i];

		while (c.charAt(0) === ' ') {
			c = c.substring(1);
		}

		if (c.indexOf(nameEQ) === 0) {
			return decodeURIComponent(c.substring(nameEQ.length, c.length));
		}
	}
	// Return null if the requested cookie is not found
	return null;
}


// Function to activate or deactivate Dark Mode
function changeTheme(darkMode) {

	// Select the body element and the Dark Mode button
	var body = document.body;
	var button = document.getElementById('dark-mode-btn');

	// Select the navbar logo and the footer logo
	var navbarLogo = document.getElementById('navbar-logo');
	var footerLogo = document.getElementById('footer-logo');

	// If Dark Mode is activated
	if (darkMode === true) {

		// Add the dark-mode class to the body
		body.classList.add('dark-mode');
		// Change both logos to their Dark Mode versions
		navbarLogo.src = 'images/logo/IEPAlogo-dark.png';
		footerLogo.src = 'images/logo/IEPAlogo-dark.png';
		// Update the button's accessibility label and pressed state
		button.setAttribute('aria-label', 'Activate light mode');
		button.setAttribute('aria-pressed', 'true');

	} else {
		// Remove the dark-mode class from the body
		body.classList.remove('dark-mode');
		// Restore the original logos
		navbarLogo.src = 'images/logo/IEPAlogo.png';
		footerLogo.src = 'images/logo/IEPAlogo.png';
		// Update the button's accessibility label and pressed state
		button.setAttribute('aria-label', 'Activate dark mode');
		button.setAttribute('aria-pressed', 'false');
	}

	// Save the user's theme preference in a cookie for 365 days
	setCookie('preferred-theme', darkMode, 365);
}


// Wait until the HTML document has been completely loaded
document.addEventListener('DOMContentLoaded', function() {
	// Select the Dark Mode button
	var button = document.getElementById('dark-mode-btn');

	// Retrieve the previously saved theme preference from the cookie
	var savedTheme = getCookie('preferred-theme');

	// Restore the user's previous theme preference when the page loads
	changeTheme(savedTheme === 'true');

	// Listen for clicks on the Dark Mode button
	button.addEventListener('click', function() {

		// Check whether Dark Mode is currently active
		var isDarkMode = document.body.classList.contains('dark-mode');
		// Switch to the opposite theme
		changeTheme(!isDarkMode);

	});

});