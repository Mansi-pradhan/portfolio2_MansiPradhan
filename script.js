// Select the menu button and nav links
const menuButton = document.getElementById('menu-button');
const navLinks = document.getElementById('nav-links');

// Function to toggle mobile menu
function toggleMenu() {
    // Toggle the 'active' class for showing/hiding the menu
    navLinks.classList.toggle('active');

    // Update the button's aria-expanded attribute for accessibility
    const isExpanded = navLinks.classList.contains('active');
    menuButton.setAttribute('aria-expanded', isExpanded);

    // Change the icon: Hamburger '☰' vs Close '✕'
    menuButton.innerHTML = isExpanded ? '✕' : '☰';
}

// Add click event listener
menuButton.addEventListener('click', toggleMenu);


// Select the form and feedback message div
const contactForm = document.getElementById('contact-form-id');
const messageDiv = document.getElementById('form-message');

if (contactForm && messageDiv) {
    contactForm.addEventListener('submit', function(event) {
        // Prevent default form submission
        event.preventDefault();

        // Get input values
        const nameInput = document.getElementById('name').value.trim();
        const emailInput = document.getElementById('email').value.trim();
        const messageInput = document.getElementById('message').value.trim();

        // Validate inputs
        if (nameInput === '' || emailInput === '' || messageInput === '') {
            messageDiv.textContent = 'Please fill out all required fields.';
            messageDiv.style.color = 'red';
        } else {
            // Mock successful submission
            messageDiv.textContent = 'Thank you for your message! I will be in touch shortly.';
            messageDiv.style.color = 'green';

            // Clear the form fields
            contactForm.reset();
        }
    });
}