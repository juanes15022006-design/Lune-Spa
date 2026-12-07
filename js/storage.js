
class Almacenamiento {

    constructor() {
        this.clave = "lune_citas";
    }

    // Obtener las citas guardadas
    obtenerCitas() {
        const citasGuardadas = localStorage.getItem(this.clave);

        return citasGuardadas ? JSON.parse(citasGuardadas) : [];
    }

    // Guardar una nueva cita
    guardarCita(cita) {
        const citas = this.obtenerCitas();

        citas.push(cita);

        localStorage.setItem(
            this.clave,
            JSON.stringify(citas)
        );
    }

    // Consultar todas las reservas
    listarCitas() {
        return this.obtenerCitas();
    }

    // Cancelar una reserva
    eliminarCita(indice) {
        const citas = this.obtenerCitas();

        citas.splice(indice, 1);

        localStorage.setItem(
            this.clave,
            JSON.stringify(citas)
        );
    }
}
