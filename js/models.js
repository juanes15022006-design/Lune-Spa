
// Clase que representa un servicio del spa
class Servicio {
    constructor(nombre) {
        this.nombre = nombre;
    }
}

// Clase que representa una cita
class Cita {
    constructor(nombre, celular, servicio, sede, fecha, hora) {
        this.nombre = nombre;
        this.celular = celular;
        this.servicio = servicio;
        this.sede = sede;
        this.fecha = fecha;
        this.hora = hora;
    }
}

// Clase encargada de administrar las citas
class GestorCitas {
    constructor() {
        this.citas = [];
    }

    agregarCita(cita) {
        this.citas.push(cita);
    }

    obtenerCitas() {
        return this.citas;
    }

    // Verificar si un horario está disponible
    horarioDisponible(sede, fecha, hora) {
        return !this.citas.some(cita =>
            cita.sede === sede &&
            cita.fecha === fecha &&
            cita.hora === hora
        );
    }
}
