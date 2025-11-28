const menu = document.querySelector('.menu-icon');
const links = document.querySelector('.nav-container');

menu.addEventListener('click', () => {
    links.classList.toggle("spread")
})

const enlace = document.querySelector('.enlace');
const traslate = document.querySelector('.gestion-reg');

enlace.addEventListener('click', () => {
    traslate.classList.toggle("traslate")
})

console.log(enlace);
console.log(traslate);




