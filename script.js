// busca el elemento .fondo (hero)
let fondo = document.querySelector('.fondo');
let animacion = false;

function updatefondo(){
    let moveY = window.scrollY;
    let maxScroll = 400;
    let movimiento = Math.min(moveY / maxScroll, 1);
    let escala = 1 + movimiento * 0.5;
    let opacidad = 1 - movimiento;

    fondo.style.transform = `scale(${escala})`;
    fondo.style.opacity = opacidad;
    animacion = false;
}

window.addEventListener('scroll', () => {
    if(!animacion){
        animacion = true;
        requestAnimationFrame(updatefondo);
    }
});
