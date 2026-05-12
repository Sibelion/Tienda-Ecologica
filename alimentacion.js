let enlaces = document.querySelectorAll(".sidebar a");
let productos = document.querySelectorAll(".producto");

enlaces.forEach(function(enlace) {
  enlace.addEventListener("click", function(e) {
    e.preventDefault();

    let filtro = enlace.dataset.filtro;

    productos.forEach(function(producto) {
      let categoria = producto.dataset.categoria;

      if (categoria === filtro) {
        producto.style.display = "block";
      } else {
        producto.style.display = "none";
      }
    });
  });
});