// MOBILE MENU

const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

menuBtn.addEventListener("click", () => {
navMenu.classList.toggle("active");
});

// TYPING EFFECT

const text =
"Since childhood, I believed one thing — money matters. At just 13, I was studying stock markets, bonds, and business fundamentals. Now at 19, that curiosity has turned into a passion. I'm deeply interested in finance, startups, and building things that create real value, also I am currently completing my B.Tech in ECE, where i have developed a strong foundation in both hardware design and software development.";

let index = 0;

function typeWriter(){

if(index < text.length){

document.getElementById("typed-text").innerHTML += text.charAt(index);

index++;

setTimeout(typeWriter, 20);

}

}

window.onload = typeWriter;


// SCROLL REVEAL

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll(){

revealElements.forEach(element => {

const windowHeight = window.innerHeight;
const top = element.getBoundingClientRect().top;

if(top < windowHeight - 100){

element.classList.add("active");

}

});

}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// CLOSE MENU AFTER CLICK

document.querySelectorAll("#nav-menu a").forEach(link=>{

link.addEventListener("click",()=>{

navMenu.classList.remove("active");

});

});