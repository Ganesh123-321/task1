document.addEventListener('DOMContentLoaded', () => {
    // Get the hamburger button and the navigation links container
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Check if the elements exist before adding the event listener
    if (hamburger && navLinks) {
        // Add a click listener to the hamburger icon
        hamburger.addEventListener('click', () => {
            // Toggle the 'active' class on the nav-links element.
            // The CSS file (style.css) handles the visual change 
            // of showing/hiding the menu when this class is present.
            navLinks.classList.toggle('active');
        });
    }

    // Optional: Add a subtle alert on contact button click
    const contactButtons = document.querySelectorAll('.contact-btn');

    contactButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Prevent default action (if it was a form submit or link)
            event.preventDefault(); 
            alert('Enquiry form would open here!');
        });
    });
});