document.addEventListener('DOMContentLoaded', () => {

    const navLinks = document.querySelectorAll('nav ul li a');

    navLinks.forEach(link => {
        if (link.getAttribute('href') && link.getAttribute('href').startsWith('#') && link.getAttribute('href').length > 1) {
            link.addEventListener('click', function(e) {
                e.preventDefault(); 
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);

                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth' 
                    });
                }
            });
        }
    });


    const searchIcon = document.querySelector('.fa-magnifying-glass');
    const heartIcon = document.querySelector('.fa-heart');

    if (searchIcon) {
        searchIcon.style.cursor = 'pointer'; 
        searchIcon.addEventListener('click', () => {
            console.log("Search icon clicked. Functionality needs to be implemented (e.g., open search bar).");
            alert("Search functionality trigger!");
        });
    }

    if (heartIcon) {
        heartIcon.style.cursor = 'pointer'; 
        heartIcon.addEventListener('click', () => {
            console.log("Wishlist icon clicked. User item added to state/storage.");
            alert("Added to Wishlist!");
        });
    }
});

