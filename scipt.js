document.addEventListener('DOMContentLoaded', () => {

    // 1. Feature: Smooth Scroll for Navigation Links
    // This ensures a smooth animation when clicking on #About, #Featured, etc.

    const navLinks = document.querySelectorAll('nav ul li a');

    navLinks.forEach(link => {
        // We only want internal links (starting with # and not just '#')
        if (link.getAttribute('href') && link.getAttribute('href').startsWith('#') && link.getAttribute('href').length > 1) {
            link.addEventListener('click', function(e) {
                e.preventDefault(); // Stop the default jump behavior
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);

                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth' // This is the smooth scroll part
                    });
                }
            });
        }
    });


    // 2. Feature: Simple Interactivity for Social Icons (Search and Wishlist)
    // This demonstrates basic event handling and alert/logging.

    const searchIcon = document.querySelector('.fa-magnifying-glass');
    const heartIcon = document.querySelector('.fa-heart');

    if (searchIcon) {
        searchIcon.style.cursor = 'pointer'; // Make it look clickable
        searchIcon.addEventListener('click', () => {
            // In a real project, you would display a search input modal/field.
            console.log("Search icon clicked. Functionality needs to be implemented (e.g., open search bar).");
            alert("Search functionality trigger!");
        });
    }

    if (heartIcon) {
        heartIcon.style.cursor = 'pointer'; // Make it look clickable
        heartIcon.addEventListener('click', () => {
            // In a real project, you would add items to a user's wishlist.
            console.log("Wishlist icon clicked. User item added to state/storage.");
            alert("Added to Wishlist!");
        });
    }
    
    // NOTE: To make the smooth scroll work, you must add the 'id' attributes
    // to your HTML sections, matching the href attributes in your navbar.
    // Example: <div class="about" id="About">...</div>
});
