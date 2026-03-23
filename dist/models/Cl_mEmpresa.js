export default class Cl_mEmpresa {
    _montoTotal = 0;
    constructor() {
    }
    procesarTrabajador(t) {
        this._montoTotal += t.salario();
    }
    get montoTotal() {
        return this._montoTotal;
    }
}
//# sourceMappingURL=Cl_mEmpresa.js.map