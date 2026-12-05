
/* =================================
   THE MOVEMENT COLLECTIVE
   Website JavaScript
================================= */

// Display the current year in the footer

const year = new Date().getFullYear();

const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.innerHTML =
        `© ${year} The Movement Collective. All rights reserved.`;
}


// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// Welcome message in the browser console

console.log("Welcome to The Movement Collective!");
console.log("Dance. Culture. Expression.");
