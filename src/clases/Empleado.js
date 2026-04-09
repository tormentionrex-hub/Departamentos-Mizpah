class Empleado {
    constructor(nombre, puesto) {
        this.nombre = nombre;
        this.puesto = puesto;
    }

    mostrarInfo() { //Metodo este muestra la info del empleado
        console.log("Nombre: " + this.nombre + ", Su Puesto: " + this.puesto);
    }
}