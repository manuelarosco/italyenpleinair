// Cookie helpers
function setCookie(name, value, days) {
    var expires = "";

    if (days) {
        var date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }

    document.cookie = name + "=" + encodeURIComponent(value) + expires + "; path=/";
}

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

    return null;
}


// Function to activate or deactivate Dark Mode
function changeTheme(darkMode) {

    var body = document.body;
    var button = document.getElementById('dark-mode-btn');

    var navbarLogo = document.getElementById('navbar-logo');
    var footerLogo = document.getElementById('footer-logo');

    if (darkMode === true) {

        body.classList.add('dark-mode');

        navbarLogo.src = './images/IEPAlogo-dark.png';
        footerLogo.src = './images/IEPAlogo-dark.png';

        button.setAttribute('aria-label', 'Activate light mode');
        button.setAttribute('aria-pressed', 'true');

    } else {

        body.classList.remove('dark-mode');

        navbarLogo.src = './images/IEPAlogo.png';
        footerLogo.src = './images/IEPAlogo.png';

        button.setAttribute('aria-label', 'Activate dark mode');
        button.setAttribute('aria-pressed', 'false');
    }

    // Save preference for 365 days
    setCookie('preferred-theme', darkMode, 365);
}


// On page load
document.addEventListener('DOMContentLoaded', function() {

    var button = document.getElementById('dark-mode-btn');

    // Retrieve saved preference
    var savedTheme = getCookie('preferred-theme');

    // Restore previous preference
    changeTheme(savedTheme === 'true');

    // Button click
    button.addEventListener('click', function() {

        var isDarkMode = document.body.classList.contains('dark-mode');

        changeTheme(!isDarkMode);

    });

});