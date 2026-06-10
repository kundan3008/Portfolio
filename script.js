// ===== SMOOTH SCROLL =====

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if(target){

            target.scrollIntoView({
                behavior:'smooth'
            });

        }

    });

});


// ===== SCROLL ANIMATION =====

const sections = document.querySelectorAll("section");

function revealSections(){

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < window.innerHeight - 100){

            section.style.opacity = "1";
            section.style.transform = "translateY(0px)";

        }

    });

}

sections.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 0.8s ease";

});

window.addEventListener("scroll", revealSections);

revealSections();


// ===== CONTACT FORM =====

const form = document.querySelector(".contact-form");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const message = form.querySelector('textarea').value;

        if(name === "" || email === "" || message === ""){

            alert("Please fill all fields");

            return;

        }

        alert("Message Sent Successfully!");

        form.reset();

    });

}


// ===== NAVBAR SHADOW ON SCROLL =====

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        nav.style.boxShadow = "0 2px 15px rgba(0,0,0,0.1)";

    }
    else{

        nav.style.boxShadow = "none";

    }

});


// ===== TYPING EFFECT =====

const text = "CSE Developer & Web Designer";

const typingElement = document.querySelector(".typing-text");

let index = 0;

function typingEffect(){

    if(typingElement){

        if(index < text.length){

            typingElement.innerHTML += text.charAt(index);

            index++;

            setTimeout(typingEffect, 100);

        }

    }

}

typingEffect();


// ===== BUTTON HOVER EFFECT =====

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

});


// ===== PROJECT CARD ANIMATION =====

const projects = document.querySelectorAll(".project");

projects.forEach(project => {

    project.addEventListener("mouseenter", () => {

        project.style.transform = "translateY(-10px)";

    });

    project.addEventListener("mouseleave", () => {

        project.style.transform = "translateY(0px)";

    });

});


// ===== MOBILE MENU =====

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

if(menuBtn){

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

// ===== DARK MODE =====

const toggleBtn = document.getElementById("theme-toggle");

if(toggleBtn){

    toggleBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if(document.body.classList.contains("dark-mode")){

            toggleBtn.textContent = "☀️";

        }
        else{

            toggleBtn.textContent = "🌙";

        }

    });

}