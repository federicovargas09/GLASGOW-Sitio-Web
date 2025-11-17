document.addEventListener('DOMContentLoaded', function () {
    
    const pista = document.querySelector('.carrusel__pista');
    if (pista) {
        const diapositivas = Array.from(document.querySelectorAll('.carrusel__diapositiva'));
        const btnAnterior = document.querySelector('.carrusel__btn--anterior');
        const btnSiguiente = document.querySelector('.carrusel__btn--siguiente');
        const indicadores = Array.from(document.querySelectorAll('.carrusel__indicador'));
        let indiceActual = 0;

        function mostrarDiapositiva(indice) {
            if (indice < 0) indice = diapositivas.length - 1;
            if (indice >= diapositivas.length) indice = 0;

            const desplazamiento = indice * -100;
            pista.style.transform = `translateX(${desplazamiento}%)`;

            diapositivas.forEach(d => d.classList.remove('carrusel__diapositiva--activa'));
            diapositivas[indice].classList.add('carrusel__diapositiva--activa');

            indicadores.forEach(i => i.classList.remove('carrusel__indicador--activo'));
            indicadores[indice].classList.add('carrusel__indicador--activo');

            indiceActual = indice;
        }

        if (btnAnterior && btnSiguiente) {
            btnAnterior.addEventListener('click', () => mostrarDiapositiva(indiceActual - 1));
            btnSiguiente.addEventListener('click', () => mostrarDiapositiva(indiceActual + 1));
        }

        indicadores.forEach(ind => {
            ind.addEventListener('click', function () {
                const numero = parseInt(ind.getAttribute('data-diapo'), 10);
                mostrarDiapositiva(numero);
            });
        });

        mostrarDiapositiva(0);
    }

    const pistaRes = document.querySelector('.resenas-carrusel__pista');
    const itemsRes = Array.from(document.querySelectorAll('.resenas-carrusel__item'));
    const btnPrevRes = document.querySelector('.resenas-carrusel__btn--anterior');
    const btnNextRes = document.querySelector('.resenas-carrusel__btn--siguiente');

    if (pistaRes && itemsRes.length > 0 && btnPrevRes && btnNextRes) {

        let indiceRes = 0;

        function mostrarResena(indice) {
            if (indice < 0) indice = itemsRes.length - 1;
            if (indice >= itemsRes.length) indice = 0;

            itemsRes.forEach((item, i) => {
                item.style.display = (i === indice) ? 'flex' : 'none';
            });

            indiceRes = indice;
        }

        btnPrevRes.addEventListener('click', () => mostrarResena(indiceRes - 1));
        btnNextRes.addEventListener('click', () => mostrarResena(indiceRes + 1));

        mostrarResena(0);
    }

});
