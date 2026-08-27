// CARGAR HEADER

fetch("..//Componentes/Header/header.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;
    })
    .catch(error => {
        console.error("Error al cargar el header:", error);
    });

// CARGAR SIDEBAR

fetch("../Componentes/Menu/Menu.html")
    .then(response => response.text())
    .then(data => {

        document.getElementById("sidebar").innerHTML = data;

        configurarSidebar();

    })
    .catch(error => {

        console.error(
            "Error al cargar el sidebar:",
            error
        );

});

//funcion del Sidebar o menu lateral
function configurarSidebar() {

    const sidebarItems =
        document.querySelectorAll(".sidebar-item");


    sidebarItems.forEach(function (item) {

        item.addEventListener("click", function (event) {

            event.preventDefault();


            const page =
                item.getAttribute("data-page");


            if (page === "Dashboard") {

                cargarPagina(
                    "../Paginas/Dashboard/Dashboard.html"
                );

            }


            if (page === "Ordenes") {

                cargarPagina(
                    "../Paginas/Orden/Ordenes.html"
                );

            }


            sidebarItems.forEach(function (element) {

                element.classList.remove("active");

            });


            item.classList.add("active");

        });

    });

}


// FUNCIÓN PARA CARGAR PÁGINAS

function cargarPagina(pagina) {

    fetch(pagina)
        .then(response => response.text())
        .then(data => {

            document.getElementById("app").innerHTML = data;


            if (
                pagina ===
                "../Paginas/Orden/N_orden.html"
            ) {

                inicializarNuevaOrden();

            }

        })
        .catch(error => {

            console.error(
                "Error al cargar la página:",
                error
            );

        });

}

cargarPagina("../Paginas/Dashboard/Dashboard.html");
cargarPagina("../Paginas/Orden/Ordenes.html");
cargarPagina("../Paginas/Orden/N_orden.html");

// =========================
// PÁGINA INICIAL
// =========================

//Funcion de la nueva orden
function inicializarNuevaOrden() {

    const addLoadButton =
        document.getElementById("addLoadButton");

    const loadTableBody =
        document.getElementById("loadTableBody");


    if (!addLoadButton || !loadTableBody) {
        return;
    }


    addLoadButton.addEventListener("click", function () {

        agregarCarga();

    });

}


function agregarCarga() {

    const loadTableBody =
        document.getElementById("loadTableBody");


    const row =
        document.createElement("tr");


    row.innerHTML = `

        <td>
            <input
                type="text"
                class="load-name"
                placeholder="Producto"
            >
        </td>


        <td>
            <input
                type="number"
                class="load-quantity"
                min="0"
                value="1"
            >
        </td>


        <td>
            <select class="load-unit">

                <option value="pieza">
                    Pieza
                </option>

                <option value="kg">
                    Kg
                </option>

                <option value="ton">
                    Tonelada
                </option>

                <option value="litro">
                    Litro
                </option>

                <option value="otro">
                    Otro
                </option>

            </select>
        </td>


        <td>
            <input
                type="number"
                class="load-weight"
                min="0"
                value="0"
            >
        </td>


        <td>
            <input
                type="number"
                class="load-price"
                min="0"
                step="0.01"
                value="0"
            >
        </td>


        <td>

            <span class="load-subtotal">
                $0.00
            </span>

        </td>


        <td>

            <button
                type="button"
                class="remove-load"
            >
                ×
            </button>

        </td>

    `;


    loadTableBody.appendChild(row);


    configurarCarga(row);

}

//Calculo automatico

function configurarCarga(row) {

    const quantity =
        row.querySelector(".load-quantity");

    const weight =
        row.querySelector(".load-weight");

    const price =
        row.querySelector(".load-price");

    const subtotal =
        row.querySelector(".load-subtotal");

    const removeButton =
        row.querySelector(".remove-load");


    function actualizarSubtotal() {

        const cantidad =
            Number(quantity.value) || 0;

        const precio =
            Number(price.value) || 0;

        const resultado =
            cantidad * precio;


        subtotal.textContent =
            `$${resultado.toFixed(2)}`;


        actualizarTotales();

    }


    quantity.addEventListener(
        "input",
        actualizarSubtotal
    );


    price.addEventListener(
        "input",
        actualizarSubtotal
    );


    weight.addEventListener(
        "input",
        actualizarTotales
    );


    removeButton.addEventListener(
        "click",
        function () {

            row.remove();

            actualizarTotales();

        }
    );

}


function actualizarTotales() {

    const rows =
        document.querySelectorAll(
            "#loadTableBody tr"
        );


    let totalWeight = 0;

    let totalPrice = 0;


    rows.forEach(function (row) {

        const weight =
            Number(
                row.querySelector(
                    ".load-weight"
                ).value
            ) || 0;


        const quantity =
            Number(
                row.querySelector(
                    ".load-quantity"
                ).value
            ) || 0;


        const price =
            Number(
                row.querySelector(
                    ".load-price"
                ).value
            ) || 0;


        totalWeight += weight;

        totalPrice += quantity * price;

    });


    document.getElementById(
        "totalWeight"
    ).textContent =
        `${totalWeight} kg`;


    document.getElementById(
        "orderTotal"
    ).textContent =
        `$${totalPrice.toFixed(2)}`;

}

