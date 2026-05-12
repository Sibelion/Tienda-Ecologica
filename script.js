let titulo = document.querySelector("h1")
titulo.textContent = "🌿 EcoVerde 🌿";
titulo.style.color = "yellow";
titulo.style.fontSize = "40px";

let contador = document.getElementById("contador");
let cantidadCarrito = 0;
let botones = document.querySelectorAll("button");
botones.forEach(function(boton) {
    boton.addEventListener("click", function() {
        cantidadCarrito += 1;
        contador.textContent = cantidadCarrito;
    });
});

let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

function showSlide(index) {
    if (index >= totalSlides) currentSlide = 0;
    else if (index < 0) currentSlide = totalSlides - 1;
    else currentSlide = index;

    document.querySelector(".slider").style.transform = `translateX(-${currentSlide * 100}%)`;
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

setInterval(() => {
    changeSlide(1);
}, 3000);
    