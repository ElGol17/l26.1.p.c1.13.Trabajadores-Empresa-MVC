import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_mTrabajador from "../models/Cl_mTrabajador.js";

export default class Cl_vEmpresa{
    btAgregarTrabajador: HTMLButtonElement;
    nominaTotal: HTMLElement;
    listaTrabajadores: HTMLElement;
    constructor(){
        this.btAgregarTrabajador = document.getElementById("body_btAgregarTrabajador") as HTMLButtonElement;
        this.nominaTotal = document.getElementById("body_nominaTotal") as HTMLElement;
        this.listaTrabajadores = document.getElementById("body_listaTrabajadores") as HTMLElement;
    }
    reportar({empresa, trabajador}: {empresa: Cl_mEmpresa, trabajador: Cl_mTrabajador}): void{
        this.listaTrabajadores.innerHTML += `El trabajador ${trabajador.nombre} tiene un salario de: ${trabajador.salario()}$ <br>`;
        this.nominaTotal.innerHTML = `${empresa.montoTotal}`;
    }
}