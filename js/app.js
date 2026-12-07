console.log("LUNE iniciado correctamente");

const almacenamiento = new Almacenamiento();
const gestorCitas = new GestorCitas();

// Cargar las citas guardadas
gestorCitas.citas = almacenamiento.obtenerCitas();

document.addEventListener("DOMContentLoaded", () => {

    // FORMULARIO DE RESERVA
    const formularioReserva = document.querySelector(
        'form[action="espera.html"]'
    );

    if (formularioReserva) {

        const parametros = new URLSearchParams(window.location.search);

        // Recuperar los datos seleccionados anteriormente
        document.getElementById("sede").value =
            parametros.get("sede") || "";

        document.getElementById("fecha").value =
            parametros.get("fecha") || "";

        document.getElementById("hora").value =
            parametros.get("hora") || "";

        formularioReserva.addEventListener("submit", (evento) => {
            evento.preventDefault();

            const datos = new FormData(formularioReserva);

            const nombre = datos.get("nombre").trim();
            const celular = datos.get("celular").trim();
            const servicio = datos.get("servicio").trim();
            const sede = datos.get("sede");
            const fecha = datos.get("fecha");
            const hora = datos.get("hora");

            if (!sede || !fecha || !hora) {
                alert("Debes seleccionar primero la sede, fecha y horario.");
                return;
            }

            // Verificar disponibilidad del horario
            if (!gestorCitas.horarioDisponible(sede, fecha, hora)) {
                alert("Este horario ya está ocupado. Por favor, selecciona otro.");
                return;
            }

            // Crear una nueva cita
            const nuevaCita = new Cita(
                nombre,
                celular,
                servicio,
                sede,
                fecha,
                hora
            );

            // Agregar la cita al gestor
            gestorCitas.agregarCita(nuevaCita);

            // Guardar la información
            try {
                almacenamiento.guardarCita(nuevaCita);
                window.location.href = "espera.html";
            } catch (error) {
                gestorCitas.citas.pop();
                alert("No fue posible guardar la reserva.");
                console.error(error);
            }
        });
    }

    // MOSTRAR CONFIRMACIÓN
    const campoNombre = document.getElementById("nombre");
    const campoServicio = document.getElementById("servicio");

    if (campoNombre && campoServicio) {

        const citas = gestorCitas.obtenerCitas();
        const ultimaCita = citas[citas.length - 1];

        if (ultimaCita) {
            campoNombre.textContent = ultimaCita.nombre;
            campoServicio.textContent = ultimaCita.servicio;
            document.getElementById("sede").textContent = ultimaCita.sede;
            document.getElementById("fecha").textContent = ultimaCita.fecha;
            document.getElementById("hora").textContent = ultimaCita.hora;
        }
    }

    // MOSTRAR TODAS LAS CITAS REGISTRADAS
    const listaCitas = document.getElementById("listaCitas");

    if (listaCitas) {

        function mostrarCitas() {

            const citasRegistradas = almacenamiento.obtenerCitas();

            listaCitas.innerHTML = "";

            if (citasRegistradas.length === 0) {

                listaCitas.innerHTML =
                    '<p class="sin-citas">Todavía no hay reservas registradas.</p>';

                return;
            }

            citasRegistradas.forEach((cita, indice) => {

                const tarjeta = document.createElement("article");
                tarjeta.className = "cita-card";

                const titulo = document.createElement("h3");
                titulo.textContent = "Cita #" + (indice + 1);

                tarjeta.appendChild(titulo);

                const campos = [
                    ["Cliente", cita.nombre],
                    ["Celular", cita.celular],
                    ["Servicio", cita.servicio],
                    ["Sede", cita.sede],
                    ["Fecha", cita.fecha],
                    ["Hora", cita.hora]
                ];

                campos.forEach(([etiqueta, valor]) => {
                    const parrafo = document.createElement("p");
                    parrafo.textContent = etiqueta + ": " + (valor || "");
                    tarjeta.appendChild(parrafo);
                });

                // Botón para cancelar la reserva
                const botonCancelar = document.createElement("button");

                botonCancelar.textContent = "CANCELAR CITA";
                botonCancelar.className = "primary-btn";

                botonCancelar.addEventListener("click", () => {

                    const confirmar = confirm(
                        "¿Estás seguro de que deseas cancelar esta cita?"
                    );

                    if (confirmar) {
                        almacenamiento.eliminarCita(indice);
                        gestorCitas.citas = almacenamiento.obtenerCitas();
                        mostrarCitas();

                        alert("La cita ha sido cancelada correctamente.");
                    }
                });

                tarjeta.appendChild(botonCancelar);
                listaCitas.appendChild(tarjeta);
            });
        }

        mostrarCitas();
    }
});
