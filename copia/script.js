/*=========================================
        DC ESTUDIO DE DISEÑO
            SCRIPT.JS
=========================================*/

/*=============================
        LOADER
==============================*/

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if (loader) {

        setTimeout(() => {

            loader.classList.add("ocultar");

        }, 1200);

    }

});

/*=============================
        HEADER SCROLL
==============================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("scroll");

    } else {

        header.classList.remove("scroll");

    }

});

/*=============================
        BOTÓN SUBIR
==============================*/

const botonSubir = document.querySelector(".subir");

window.addEventListener("scroll", () => {

    if (!botonSubir) return;

    if (window.scrollY > 500) {

        botonSubir.style.display = "flex";

    } else {

        botonSubir.style.display = "none";

    }

});

if (botonSubir) {

    botonSubir.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*=============================
        MENÚ RESPONSIVE
==============================*/

const menu = document.querySelector("nav");

const menuToggle = document.querySelector(".menu-toggle");

if (menuToggle) {

    menuToggle.addEventListener("click", () => {

        menu.classList.toggle("activo");

    });

}

/*=============================
        CERRAR MENÚ
==============================*/

const enlaces = document.querySelectorAll("nav a");

enlaces.forEach(enlace => {

    enlace.addEventListener("click", () => {

        if (menu.classList.contains("activo")) {

            menu.classList.remove("activo");

        }

    });

});

/*=============================
        SCROLL SUAVE
==============================*/

document.querySelectorAll('a[href^="#"]').forEach(ancla => {

    ancla.addEventListener("click", function(e){

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        if(destino){

            destino.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});
/*=========================================
        CONTADORES
=========================================*/

const contadores = document.querySelectorAll(".contador");

const iniciarContadores = () => {

    contadores.forEach(contador => {

        const objetivo = +contador.dataset.valor;

        let actual = 0;

        const incremento = objetivo / 100;

        const actualizar = () => {

            actual += incremento;

            if (actual < objetivo) {

                contador.textContent = "+" + Math.floor(actual);

                requestAnimationFrame(actualizar);

            } else {

                contador.textContent = "+" + objetivo;

            }

        };

        actualizar();

    });

};

const seccionContadores = document.querySelector(".estadisticas");

let contadorIniciado = false;

window.addEventListener("scroll", () => {

    if (!seccionContadores) return;

    const posicion = seccionContadores.getBoundingClientRect().top;

    const pantalla = window.innerHeight;

    if (posicion < pantalla - 100 && !contadorIniciado) {

        iniciarContadores();

        contadorIniciado = true;

    }

});

/*=========================================
        ANIMACIONES AL HACER SCROLL
=========================================*/

const elementos = document.querySelectorAll(
".titulo-seccion, .producto-card, .porque-card, .mv-card, .paso, .testimonio, .trabajo-item"
);

const mostrarElementos = () => {

    elementos.forEach(elemento => {

        const posicion = elemento.getBoundingClientRect().top;

        const pantalla = window.innerHeight;

        if (posicion < pantalla - 120) {

            elemento.classList.add("visible");

        }

    });

};

window.addEventListener("scroll", mostrarElementos);

window.addEventListener("load", mostrarElementos);



/*=========================================
        LIGHTBOX GALERÍA
=========================================*/

const imagenes = document.querySelectorAll(".galeria-grid img");

const lightbox = document.createElement("div");

lightbox.className = "lightbox";

lightbox.innerHTML = `

    <span class="cerrar-lightbox">&times;</span>

    <img class="lightbox-img">

`;

document.body.appendChild(lightbox);

const imagenGrande = lightbox.querySelector(".lightbox-img");

const cerrar = lightbox.querySelector(".cerrar-lightbox");

imagenes.forEach(imagen => {

    imagen.addEventListener("click", () => {

        lightbox.classList.add("mostrar");

        imagenGrande.src = imagen.src;

    });

});

cerrar.addEventListener("click", () => {

    lightbox.classList.remove("mostrar");

});

lightbox.addEventListener("click", e => {

    if(e.target === lightbox){

        lightbox.classList.remove("mostrar");

    }

});

/*=========================================
        MENSAJE WHATSAPP
=========================================*/

const botonesProducto = document.querySelectorAll(".btn-producto");

botonesProducto.forEach(boton=>{

    boton.addEventListener("click",(e)=>{

        e.preventDefault();

        const producto = boton.parentElement.querySelector("h3").textContent;

        const mensaje = encodeURIComponent(
        `Hola, me interesa cotizar el producto: ${producto}`
        );

        window.open(
        `https://wa.me/ 747 139 1633?text=${mensaje}`,
        "_blank"
        );

    });

});

/*=========================================
        AÑO AUTOMÁTICO
=========================================*/

const copyright = document.querySelector(".copyright");

if(copyright){

    copyright.innerHTML =
    `© ${new Date().getFullYear()} DC Estudio de Diseño | Todos los derechos reservados.`;

}
/*=========================================
        CURSOR PERSONALIZADO
=========================================*/

const cursor = document.createElement("div");

cursor.className = "cursor";

document.body.appendChild(cursor);

document.addEventListener("mousemove",(e)=>{

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});

document.querySelectorAll("a, button, .producto-card, .trabajo-item").forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        cursor.classList.add("grande");

    });

    item.addEventListener("mouseleave",()=>{

        cursor.classList.remove("grande");

    });

});

/*=========================================
            PARALLAX HERO
=========================================*/

window.addEventListener("scroll",()=>{

    const hero = document.querySelector(".hero");

    if(hero){

        hero.style.backgroundPositionY =
        window.scrollY * 0.4 + "px";

    }

});

/*=========================================
        EFECTO ESCRITURA
=========================================*/

const titulo = document.querySelector(".hero-texto h1");

if(titulo){

    const texto = titulo.innerHTML;

    titulo.innerHTML = "";

    let i = 0;

    function escribir(){

        if(i < texto.length){

            titulo.innerHTML += texto.charAt(i);

            i++;

            setTimeout(escribir,25);

        }

    }

    escribir();

}
/*=========================================
        EFECTO PARALLAX SUAVE
=========================================*/

window.addEventListener("scroll", () => {

    const elementos = document.querySelectorAll(".producto-card, .porque-card");

    elementos.forEach(elemento => {

        const velocidad = 0.05;

        const y = window.scrollY * velocidad;

        elemento.style.transform = `translateY(${y}px)`;

    });

});

/*=========================================
        EFECTO RIPPLE EN BOTONES
=========================================*/

document.querySelectorAll(".btn, .btn-producto, .btn-servicio").forEach(boton => {

    boton.addEventListener("click", function(e) {

        const circulo = document.createElement("span");

        circulo.classList.add("ripple");

        const rect = this.getBoundingClientRect();

        circulo.style.left = (e.clientX - rect.left) + "px";
        circulo.style.top = (e.clientY - rect.top) + "px";

        this.appendChild(circulo);

        setTimeout(() => {

            circulo.remove();

        }, 600);

    });

});

/*=========================================
        PREVENIR ERROR DE IMÁGENES
=========================================*/

document.querySelectorAll("img").forEach(imagen => {

    imagen.onerror = function(){

        this.src = "img/no-image.png";

    };

});

/*=========================================
        MENSAJE FINAL
=========================================*/

console.log("%cDC Estudio de Diseño", "color:#b6204a;font-size:22px;font-weight:bold;");
console.log("%cSitio desarrollado con HTML, CSS y JavaScript.", "color:white;");

