export default class Cl_vEmpresa {
    btAgregarTrabajador;
    nominaTotal;
    listaTrabajadores;
    constructor() {
        this.btAgregarTrabajador = document.getElementById("body_btAgregarTrabajador");
        this.nominaTotal = document.getElementById("body_nominaTotal");
        this.listaTrabajadores = document.getElementById("body_listaTrabajadores");
    }
    reportar({ empresa, trabajador }) {
        this.listaTrabajadores.innerHTML += `El trabajador ${trabajador.nombre} tiene un salario de: ${trabajador.salario()}$ <br>`;
        this.nominaTotal.innerHTML = `${empresa.montoTotal}`;
    }
}
//# sourceMappingURL=Cl_vEmpresa.js.map