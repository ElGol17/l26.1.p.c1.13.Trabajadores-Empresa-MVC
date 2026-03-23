export default class Cl_mTrabajador {
    _nombre;
    _horasReg;
    _horasExt;
    constructor({ nombre, horasReg, horasExt }) {
        this._nombre = nombre;
        this._horasReg = horasReg;
        this._horasExt = horasExt;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set horasReg(horasReg) {
        this._horasReg = horasReg;
    }
    get horasReg() {
        return this._horasReg;
    }
    set horasExt(horasExt) {
        this._horasExt = horasExt;
    }
    get horasExt() {
        return this._horasExt;
    }
    salario() {
        return this._horasReg * 10 + this._horasExt * 25;
    }
}
//# sourceMappingURL=Cl_mTrabajador.js.map