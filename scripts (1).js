/* ---------- MENÚ HAMBURGUESA ===== */
function toggleMenu() {
    document.getElementById('menuDesplegable').classList.toggle('abierto');
    document.getElementById('hamburger').classList.toggle('open');
    document.getElementById('overlay').classList.toggle('visible');
}

function cerrarMenu() {
    document.getElementById('menuDesplegable').classList.remove('abierto');
    document.getElementById('hamburger').classList.remove('open');
    document.getElementById('overlay').classList.remove('visible');
}

/* ---------- ESTADO GLOBAL FAVORITOS ---------- */
let productoActual = {};
let favoritos = [];

/* ---------- ABRIR MODAL AL HACER CLICK EN PRODUCTO ---------- */
document.querySelectorAll('.producto').forEach(card => {

    card.addEventListener('click', function(e) {

        if (
            e.target.classList.contains('btn') ||
            e.target.classList.contains('fav-card-btn')
        ) return;

        const img    = card.querySelector('img')?.src || '';
        const marca  = card.querySelector('.marca')?.innerText || '';
        const nombre = card.querySelector('h3')?.innerText || '';
        const desc   = card.querySelector('.descripcion')?.innerText || '';
        const precio = card.querySelector('.precio')?.innerText || '';

        productoActual = { img, marca, nombre, desc, precio };

        document.getElementById('modalImg').src = img;
        document.getElementById('modalMarca').innerText = marca;
        document.getElementById('modalNombre').innerText = nombre;
        document.getElementById('modalDesc').innerText = desc;
        document.getElementById('modalPrecio').innerText = precio;

        document.getElementById('btnFav').innerText =
            favoritos.includes(nombre) ? '❤️' : '🤍';

        document.getElementById('modalOverlay').style.display = 'flex';
    });
});

/* ---------- CERRAR MODAL ---------- */
function cerrarModal() {
    document.getElementById('modalOverlay').style.display = 'none';
}

document.getElementById('modalOverlay')
?.addEventListener('click', function(e) {

    if (e.target === this) cerrarModal();
});

/* ---------- FAVORITOS ---------- */
function toggleFavorito() {

    const nombre = productoActual.nombre;

    const idx = favoritos.indexOf(nombre);

    const esFav = idx === -1;

    if (esFav) {
        favoritos.push(nombre);
    } else {
        favoritos.splice(idx, 1);
    }

    document.getElementById('btnFav').innerText =
        esFav ? '❤️' : '🤍';

    sincronizarFavCards();
}

/* ---------- FAVORITOS DESDE TARJETA ---------- */
function toggleFavDesdeCard(e, btn, nombre) {

    e.stopPropagation();

    const idx = favoritos.indexOf(nombre);

    const esFav = idx === -1;

    if (esFav) {
        favoritos.push(nombre);
    } else {
        favoritos.splice(idx, 1);
    }

    btn.innerText = esFav ? '❤️' : '🤍';
}

function sincronizarFavCards() {

    document.querySelectorAll('.fav-card-btn').forEach(btn => {

        const card = btn.closest('.producto');

        const nombre =
            card.querySelector('h3')?.innerText || '';

        btn.innerText =
            favoritos.includes(nombre)
                ? '❤️'
                : '🤍';
    });
}

/* ===== SLIDER ===== */
let slideActual = 0;
const totalSlides = 3;
let sliderAuto;

function iniciarSlider() {

    const dotsContainer =
        document.getElementById('sliderDots');

    const sliderTrack =
        document.getElementById('eceSliderTrack');

    if (!dotsContainer || !sliderTrack) return;

    dotsContainer.innerHTML = '';

    for (let i = 0; i < totalSlides; i++) {

        const dot = document.createElement('button');

        dot.className =
            'slider-dot' + (i === 0 ? ' active' : '');

        dot.onclick = () => irASlide(i);

        dotsContainer.appendChild(dot);
    }

    sliderAuto =
        setInterval(() => cambiarSlide(1), 3500);
}

function irASlide(n) {

    const sliderTrack =
        document.getElementById('eceSliderTrack');

    if (!sliderTrack) return;

    slideActual = n;

    sliderTrack.style.transform =
        `translateX(-${n * 100}%)`;

    document.querySelectorAll('.slider-dot')
    .forEach((d, i) => {

        d.classList.toggle('active', i === n);
    });
}

function cambiarSlide(dir) {

    clearInterval(sliderAuto);

    slideActual =
        (slideActual + dir + totalSlides) % totalSlides;

    irASlide(slideActual);

    sliderAuto =
        setInterval(() => cambiarSlide(1), 3500);
}

iniciarSlider();

/* ===== FILTRADO DE CATEGORÍAS ===== */
function filtrarCategoria(filtro) {

    document.querySelectorAll('.categoria')
    .forEach(c => {

        c.style.background = 'white';
        c.style.color = 'inherit';
        c.style.boxShadow =
            '0 5px 10px rgba(0,0,0,0.1)';
        c.style.transform = 'translateY(0)';
    });

    const categoriaActiva =
        document.querySelector(
            `.categoria[data-filtro="${filtro}"]`
        );

    if (categoriaActiva) {

        categoriaActiva.style.background = '#ffe4ec';

        categoriaActiva.style.boxShadow =
            '0 10px 20px rgba(233, 30, 99, 0.2)';

        categoriaActiva.style.transform =
            'translateY(-5px)';
    }

    const productos =
        document.querySelectorAll('.producto');

    productos.forEach(prod => {

        if (
            filtro === 'todos' ||
            prod.getAttribute('data-categoria') === filtro
        ) {

            prod.style.display = 'block';

        } else {

            prod.style.display = 'none';
        }
    });

    const titulo =
        document.getElementById('tituloProductos');

    if (titulo) {

        switch(filtro) {

            case 'maquillaje':
                titulo.innerText =
                    'Productos de Maquillaje';
                break;

            case 'skincare':
                titulo.innerText =
                    'Productos de Skincare';
                break;

            case 'accesorios':
                titulo.innerText =
                    'Productos de Accesorios';
                break;

            default:
                titulo.innerText =
                    'Nuestros Productos';
        }
    }

    const productosSeccion =
        document.getElementById('productos');

    if (productosSeccion) {

        productosSeccion.scrollIntoView({
            behavior: 'smooth'
        });
    }
}