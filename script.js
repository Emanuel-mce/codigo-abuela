// Hacer que la galería aparezca al hacer scroll
const recuerdos = document.getElementById("recuerdos");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

if (recuerdos) {
    observer.observe(recuerdos);
}

// Ampliar fotografías al hacer clic
document.querySelectorAll(".galeria img").forEach(imagen => {
    imagen.addEventListener("click", () => {
        // Solo si la imagen carga bien
        if (imagen.naturalWidth === 0) return;

        const ventana = window.open("", "_blank");

        if (ventana) {
            const img = ventana.document.createElement("img");
            img.src = imagen.src;
            img.alt = imagen.alt;

            ventana.document.body.style.margin = "0";
            ventana.document.body.style.background = "#222";
            ventana.document.body.style.display = "flex";
            ventana.document.body.style.justifyContent = "center";
            ventana.document.body.style.alignItems = "center";
            ventana.document.body.style.minHeight = "100vh";
            ventana.document.title = imagen.alt;

            img.style.maxWidth = "95%";
            img.style.maxHeight = "95vh";
            img.style.objectFit = "contain";
            img.style.borderRadius = "8px";
            img.style.boxShadow = "0 0 30px rgba(0,0,0,0.6)";

            ventana.document.body.appendChild(img);
        }
    });
});