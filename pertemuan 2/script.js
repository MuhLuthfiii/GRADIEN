// ==========================================
// NAVBAR MOBILE
// ==========================================

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

});

// ==========================================
// FILTER PROJECT
// ==========================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(card => {

            if(filter === "all"){

                card.style.display = "block";

            }else{

                if(card.dataset.category === filter){

                    card.style.display = "block";

                }else{

                    card.style.display = "none";

                }

            }

        });

    });

});

// ==========================================
// VALIDASI FORM
// ==========================================

const form = document.getElementById("contactForm");
const error = document.getElementById("errorMessage");

form.addEventListener("submit", function(e){

    e.preventDefault();

    error.innerHTML = "";

    const nama = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("message").value.trim();

    if(nama === ""){

        error.innerHTML = "Nama harus diisi.";

        return;

    }

    if(email === ""){

        error.innerHTML = "Email harus diisi.";

        return;

    }

    const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!regex.test(email)){

        error.innerHTML = "Format email tidak valid.";

        return;

    }

    if(pesan.length < 10){

        error.innerHTML =
        "Pesan minimal 10 karakter.";

        return;

    }

    alert("Pesan berhasil dikirim!");

    form.reset();

});

// ==========================================
// TYPING EFFECT
// ==========================================

const words = [

"Web Developer",
"UI / UX Designer",
"Frontend Developer",
"Programmer"

];

let wordIndex = 0;
let charIndex = 0;

const typing =
document.getElementById("typing");

let deleting = false;

function typeEffect(){

    const current =
    words[wordIndex];

    if(!deleting){

        typing.textContent =
        current.substring(0,charIndex++);

        if(charIndex > current.length){

            deleting = true;

            setTimeout(typeEffect,1200);

            return;

        }

    }else{

        typing.textContent =
        current.substring(0,charIndex--);

        if(charIndex < 0){

            deleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect,100);

}

typeEffect();

// ==========================================
// SCROLL ANIMATION
// ==========================================

const fadeElements = document.querySelectorAll(

".about-card,.timeline-item,.project-card,.skill"

);

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

fadeElements.forEach(el=>{

    el.classList.add("fade-up");

    observer.observe(el);

});

// ==========================================
// ACTIVE MENU
// ==========================================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const top =
        section.offsetTop - 120;

        if(pageYOffset >= top){

            current =
            section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")
        == "#" + current){

            link.classList.add("active");

        }

    });

});

// ==========================================
// BACK TO TOP
// ==========================================

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ==========================================
// SMOOTH SCROLL
// ==========================================

document.querySelectorAll(
'a[href^="#"]'
).forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(
            this.getAttribute("href")
        ).scrollIntoView({

            behavior:"smooth"

        });

    });

});

// ==========================================
// LOADING
// ==========================================

window.addEventListener("load",()=>{

    document.body.style.opacity = "1";

});

// ==========================================
// CONSOLE
// ==========================================

console.log("Portfolio Muhammad Luthfi berhasil dijalankan.");