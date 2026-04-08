class Departamento {
  constructor(id, numero, piso, metrosCuadrados, precioAlquiler, edificioId) {
    this.id = id;
    this.numero = numero;
    this.piso = piso;
    this.metrosCuadrados = metrosCuadrados;
    this.precioAlquiler = precioAlquiler;
    this.edificioId = edificioId;
    this.estaAlquilado = false;
  }
}
