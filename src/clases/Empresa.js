class Empresa {
    constructor(nombre) {
        this.nombre = nombre;
        this.departamentos = [];
    }

    agregarDepartamento(dep) {
        this.departamentos.push(dep);
    }


    mostrarEmpresa() {
        console.log("Empresa: " + this.nombre);
        this.departamentos.forEach(dep => {
            dep.mostrarEmpleados();
        })
    }

}