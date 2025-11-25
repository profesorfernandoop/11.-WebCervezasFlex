/*
document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.querySelector('.menu-btn');
    const nav = document.querySelector('.nav ul');

    menuBtn.addEventListener('click', function () {
        nav.classList.toggle('show');
    });
});
*/

document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.querySelector('.menu-btn');
    const nav = document.querySelector('.nav ul');

    menuBtn.addEventListener('click', function () {
        nav.classList.toggle('show');
    });

    // Cerrar el menú al hacer clic en un enlace
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('show');
        });
    });
});

