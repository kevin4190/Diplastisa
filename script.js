const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const links = navLinks.querySelectorAll("a");
menuBtn.addEventListener("click", () =>{
    navLinks.classList.toggle("active");
    if(navLinks.classList.contains("active")){
        menuBtn.innerHTML = "X";
        menuBtn.setAttribute("aria-expanded", "true")

    }else{
        menuBtn.innerHTML = "≡";
        menuBtn.setAttribute("aria-expanded", "false")
    }
});
links.forEach(link => {
    link.addEventListener("click", () =>{
        navLinks.classList.remove("active");
        menuBtn.innerHTML = "≡";
        menuBtn.setAttribute("aria-expanded", "false")
    })
})

const btnSubir = document.getElementById("btnSubir");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    btnSubir.style.display = "flex";
  } else {
    btnSubir.style.display = "none";
  }
});

btnSubir.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


document.addEventListener("DOMContentLoaded", () => {

  const buscador = document.getElementById("buscador");
  const productos = document.querySelectorAll("#lista-productos .producto-card");

  function filtrarProductos() {
    const texto = buscador.value.toLowerCase().trim();

    productos.forEach(producto => {
      const nombre = producto.querySelector("h3").textContent.toLowerCase();
      const descripcion = producto.querySelector("p").textContent.toLowerCase();

      if (nombre.includes(texto) || descripcion.includes(texto)) {
        producto.style.display = "block";
      } else {
        producto.style.display = "none";
      }
    });
  }

  // Evento al escribir
  buscador.addEventListener("input", filtrarProductos);

  // Evento al presionar ENTER
  buscador.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      filtrarProductos();
    }
  });

});



