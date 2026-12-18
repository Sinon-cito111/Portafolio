
const nombre = 'Simón Bedoya';
const rol = 'Desarrollador de Software en formación';
const ciudad = 'Tu ciudad';
const aniosPractica = 1;
const correo = 'simonbedoya01@gmail.com';
const github = 'https://github.com/Sinon-cito111';
const frase = 'Mi portafolio habla de mí; mi código también.';

let disponible = true;
let proyectosPublicados = 2;

let sitioWeb = null;

console.log('--- Tipos de datos ---');
console.log('nombre:', typeof nombre);
console.log('rol:', typeof rol);
console.log('ciudad:', typeof ciudad);
console.log('aniosPractica:', typeof aniosPractica);
console.log('correo:', typeof correo);
console.log('github:', typeof github);
console.log('frase:', typeof frase);
console.log('disponible:', typeof disponible);
console.log('proyectosPublicados:', typeof proyectosPublicados);
console.log('sitioWeb:', typeof sitioWeb);
console.log('sitioWeb === null:', sitioWeb === null);

const tarjeta = `
========================================
  ${nombre}
  ${rol}
----------------------------------------
  Ciudad:        ${ciudad}
  Experiencia:   ${aniosPractica} año(s) de práctica
  Disponible:    ${disponible ? 'Sí' : 'No'}
  Proyectos:     ${proyectosPublicados}
  Correo:        ${correo}
  GitHub:        ${github}
  Sitio web:     ${sitioWeb ?? 'Aún no publicado'}
----------------------------------------
  "${frase}"
========================================
`;
console.log(tarjeta);

const hora = new Date().getHours();
let saludo;

if (hora >= 5 && hora <= 11) {
    saludo = 'Buenos días';
} else if (hora >= 12 && hora <= 18) {
    saludo = 'Buenas tardes';
} else {
    saludo = 'Buenas noches';
}

console.log(`${saludo}, bienvenido a mi portafolio.`);
console.log(disponible ? 'Estoy disponible para nuevos proyectos.' : 'Por ahora no estoy disponible para nuevos proyectos.');

const nombreContacto = '   ';
const correoContacto = 'visitante@@correo';
const mensajeContacto = 'Hola';
let errores = '';

if (!nombreContacto.trim()) {
    errores += '\n- El nombre no puede estar vacío.';
}

if (!correoContacto.includes('@') || !correoContacto.includes('.')) {
    errores += '\n- El correo debe contener "@" y ".".';
}

if (!mensajeContacto.trim() || mensajeContacto.trim().length < 20) {
    errores += '\n- El mensaje debe tener al menos 20 caracteres.';
}

let arrobas = 0;

for (let i = 0; i < correoContacto.length; i++) {
    if (correoContacto[i] === '@') {
        arrobas++;
    }
}

if (arrobas !== 1) {
    errores += `\n- El correo debe tener exactamente una "@" (tiene ${arrobas}).`;
}

if (errores) {
    console.error(`El mensaje de contacto tiene errores:${errores}`);
} else {
    console.info('Mensaje de contacto válido.');
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('year').textContent = new Date().getFullYear();

    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('menu-icon-open');
    const iconClose = document.getElementById('menu-icon-close');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
        iconOpen.classList.toggle('hidden');
        iconClose.classList.toggle('hidden');
        btn.setAttribute('aria-expanded', !menu.classList.contains('hidden'));
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
            iconOpen.classList.remove('hidden');
            iconClose.classList.add('hidden');
            btn.setAttribute('aria-expanded', 'false');
        });
    });

    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg');
            navbar.classList.replace('bg-dark-bg/80', 'bg-dark-bg/95');
        } else {
            navbar.classList.remove('shadow-lg');
            navbar.classList.replace('bg-dark-bg/95', 'bg-dark-bg/80');
        }
    });

    const fadeElements = document.querySelectorAll('.fade-in-section');
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        fadeElements.forEach(el => observer.observe(el));
    } else {
        fadeElements.forEach(el => el.classList.add('is-visible'));
    }

    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-accent');
            if (current && link.getAttribute('href') === '#' + current) {
                link.classList.add('text-accent');
            }
        });
    });
});