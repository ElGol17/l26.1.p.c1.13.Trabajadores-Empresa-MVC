import Cl_mTrabajador from "./Cl_mTrabajador.js";

export default class Cl_mEmpresa{
    private _montoTotal: number = 0;
    constructor(){
    }
    procesarTrabajador(t: Cl_mTrabajador): void{
        this._montoTotal += t.salario();
    }
    get montoTotal(): number{
        return this._montoTotal;
    }
}