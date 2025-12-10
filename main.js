// Año automático en el footer
const spanAnio = document.getElementById("anio-footer");
if (spanAnio) {
    const anioActual = new Date().getFullYear();
    spanAnio.textContent = anioActual;
}

// Lógica de botones "Añadir al carrito"
const botonesCarrito = document.getElementsByClassName("btn-carrito");
const productosEnCarrito = [];

for (let i = 0; i < botonesCarrito.length; i++) {
    const boton = botonesCarrito[i];

    boton.addEventListener("click", () => {
        const nombreProducto = boton.getAttribute("data-producto") || "Producto";
        alert(`${nombreProducto} añadido al carrito`);

        productosEnCarrito.push(nombreProducto);
        console.log("Productos en carrito:", productosEnCarrito);

        // Mostrar mensaje bajo el botón
        const contenedor = boton.parentElement;
        const mensaje = contenedor.querySelector(".mensaje-carrito");
        if (mensaje) {
            mensaje.textContent = `${nombreProducto} añadido al carrito correctamente.`;
            setTimeout(() => {
                mensaje.textContent = "";
            }, 3000);
        }
    });
}

// ---- Slider de imágenes en el hero ----
const hero = document.getElementById("hero");

if (hero) {
    const heroImages = [
        "hero1.jpg",
        "hero2.jpeg",
        "hero3.jpg",
        "hero4.jpg",
    ];

    let heroIndex = 0;

    // Imagen inicial
    hero.style.backgroundImage = `url(${heroImages[heroIndex]})`;

    // Cambia la imagen cada 5 segundos (5000 ms)
    setInterval(() => {
        heroIndex = (heroIndex + 1) % heroImages.length;
        hero.style.backgroundImage = `url(${heroImages[heroIndex]})`;
    }, 5000);
}
// ---- Ofertas automáticas en ofertas.html ----
if (window.location.pathname.includes("ofertas.html")) {
    const precios = document.querySelectorAll("#productos-destacados .precio");

    precios.forEach(precioEl => {
        const precioOriginal = parseFloat(precioEl.dataset.precioOriginal);

        if (!isNaN(precioOriginal)) {
            // Descuento del 20 %
            const precioOferta = (precioOriginal * 0.8).toFixed(2);
            precioEl.textContent = `${precioOferta}€`;
            // Para ver el precio en oferta en rojo
            precioEl.classList.add("precio-oferta");
        }
    });
}
