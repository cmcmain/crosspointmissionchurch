// Navbar background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if(window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
});

// Extra button functionality if needed
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Example: log button click
        console.log('Button clicked:', this.textContent);
    });
});


// Show/hide contact message box (FULL SAFE VERSION)
document.addEventListener("DOMContentLoaded", function () {

    const contactBtn = document.getElementById('contactBtn');
    const contactMessage = document.getElementById('contactMessage');
    const closeMsg = document.getElementById('closeMsg');

    if (contactBtn && contactMessage && closeMsg) {

        contactBtn.addEventListener('click', () => {
            contactMessage.classList.remove('d-none');
        });

        closeMsg.addEventListener('click', () => {
            contactMessage.classList.add('d-none');
        });

        contactMessage.addEventListener('click', (e) => {
            if (e.target === contactMessage) {
                contactMessage.classList.add('d-none');
            }
        });

    }

});

// about code JS

// Animate.css scroll trigger
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.animate__animated');

    function isInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight)
        );
    }

    function animateOnScroll() {
        animatedElements.forEach(el => {
            if (isInViewport(el)) {
                el.classList.add('animate__fadeIn', 'animate__slow');
            }
        });
    }

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // trigger on load
});

// devotional section (SAFE VERSION)
document.addEventListener("DOMContentLoaded", function() {
    const devotionalTab = document.getElementById("devotionalDropdown");

    if (devotionalTab) {
        devotionalTab.addEventListener("click", function(e) {
            e.preventDefault();
        });
    }
});