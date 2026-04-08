class Departamento {
    constructor(nombre) {
        this.nombre = nombre;
        this.empleados = [];
    }

    // aqui pongo los metodos

    agregarEmpleado(empleado) {
        this.empleados.push(empleado);
    }

    mostrarEmpleados() {
        console.log("Empleados del departamento: " + this.nombre);

        if (this.empleados.length === 0) {
            console.log("Aun no hay empleados disponibles");
        } else {
            this.empleados.forEach(empleado => {
                empleado.mostrarInfo();
            });
        }
    }
}
