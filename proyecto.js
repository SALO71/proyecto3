
    document.addEventListener("DOMContentLoaded", function () {

        const enlacesMenu = document.querySelectorAll(".navBar a");

        enlacesMenu.forEach(function (enlace) {
            enlace.addEventListener("click", function () {

                // Quitamos la clase "activo" de todos
                enlacesMenu.forEach(function (item) {
                    item.classList.remove("activo");
                });

                // Agregamos "activo" al que se hizo clic
                enlace.classList.add("activo");
            });
        });
    });

