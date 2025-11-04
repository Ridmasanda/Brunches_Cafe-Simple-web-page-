// SIMPLE JAVASCRIPT FUNCTIONS

// Function 1: Display alert when exploring menu
function showAlert() {
    alert("Welcome to our menu! Scroll down to see all our delicious coffee options.");
}

// Function 2: Handle form submission with validation
function handleFormSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    
    // Validate that fields are not empty
    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields!");
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address!");
        return;
    }
    
    // Show success message
    const statusDiv = document.getElementById("form-status");
    statusDiv.style.color = "green";
    statusDiv.innerHTML = "✅ Message sent successfully! Thank you, " + name + ". We'll get back to you soon!";
    
    // Reset form
    document.querySelector(".contact-form").reset();
    
    // Clear status message after 5 seconds
    setTimeout(() => {
        statusDiv.innerHTML = "";
    }, 5000);
}

// Function 3: Fade in elements on page load
window.addEventListener("load", () => {
    const fadeElements = document.querySelectorAll(".fade-in");
    fadeElements.forEach(element => {
        element.style.opacity = "0";
        setTimeout(() => {
            element.style.animation = "slideUp 0.8s ease-out forwards";
        }, 100);
    });
});

// Function 4: Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId !== "#") {
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Function 5: Add scroll animation effects
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.pageYOffset + window.innerHeight;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollPosition > sectionTop + 100) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});

// Function 6: Initialize page animations
document.addEventListener('DOMContentLoaded', () => {
    // Add initial state for scroll animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Add hover effect to table rows
    const tableRows = document.querySelectorAll('table tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Function 7: Dynamic year in footer
const updateFooterYear = () => {
    const footer = document.querySelector('footer p');
    if (footer) {
        const currentYear = new Date().getFullYear();
        footer.textContent = footer.textContent.replace(/\d{4}/, currentYear);
    }
};

// Call the footer year update on load
updateFooterYear();