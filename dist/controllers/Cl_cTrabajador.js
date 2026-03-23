import Cl_mTrabajador from "../models/Cl_mTrabajador.js";
import vista from "../views/Cl_vTrabajador.js";
export default class Cl_cTrabajador {
    vista = new vista();
    callback;
    constructor({ callback }) {
        this.callback = callback;
        this.vista.btProcesar.onclick = () => this.btProcesarOnclick();
        this.vista.btCancelar.onclick = () => this.btCancelarOnclick();
    }
    btCancelarOnclick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btProcesarOnclick() {
        this.callback(new Cl_mTrabajador({ nombre: this.vista.nombre, horasReg: this.vista.horasReg, horasExt: this.vista.horasExt }));
        this.vista.ocultar();
    }
}
//# sourceMappingURL=Cl_cTrabajador.js.map