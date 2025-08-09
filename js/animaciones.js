// Animaciones con Intersection Observer
const secciones = document.querySelectorAll('.information, .portfolio_container > div');

const opciones = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
        }
    });
}, opciones);

secciones.forEach(sec => {
    observer.observe(sec);
});