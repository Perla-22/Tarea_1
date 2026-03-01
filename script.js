document.addEventListener('DOMContentLoaded', () => {

    //Logica cambio de tema modo oscuro
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    themeToggleBtn.addEventListener('click', () => {
        // Verificamos el tema actual
        const currentTheme = htmlElement.getAttribute('data-theme');
        
        if (currentTheme === 'dark') {
            // Regresamos al modo claro
            htmlElement.removeAttribute('data-theme');
            themeToggleBtn.textContent = 'Modo Claro';
        } else {
            // Nos pasamos al modo oscuro
            htmlElement.setAttribute('data-theme', 'dark');
            themeToggleBtn.textContent = 'Modo Oscuro';
        }
    });


    //Logica navegacion
    // Seleccionamos todos los enlaces que empiezan con "#"
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Evita el salto brusco por defecto
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Aplicamos el scroll al botón principal del Hero
    const btnExplorar = document.getElementById('btn-explorar');
    btnExplorar.addEventListener('click', () => {
        document.getElementById('propiedades').scrollIntoView({
            behavior: 'smooth'
        });
    });


    //Logica boton ver detalles
    const botonesDetalles = document.querySelectorAll('.btn-detalles');

    botonesDetalles.forEach(boton => {
        boton.addEventListener('click', (e) => {
            // Extraemos el nombre del archivo guardado en el atributo data-archivo del HTML
            const nombreArchivo = e.target.getAttribute('data-archivo');
            
            //lanzamos una alerta amigable.
            alert(`Libro: ${nombreArchivo}... \n\nUna historia que te encantara.`);
        });
    });

});