import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_vEmpresa from "../views/Cl_vEmpresa.js"
import Cl_cTrabajador from "./Cl_cTrabajador.js"

export default class Cl_cEmpresa{
    private vEmpresa = new Cl_vEmpresa();
    private mEmpresa = new Cl_mEmpresa();
    constructor(){
        this.vEmpresa.btAgregarTrabajador.onclick = () => this.agregarTrabajador();
    }
    agregarTrabajador(): void{
        new Cl_cTrabajador({callback: (trabajador) => {
            if (trabajador){
                this.mEmpresa.procesarTrabajador(trabajador);
                this.vEmpresa.reportar({empresa: this.mEmpresa, trabajador});
            }
        }})
    }
}