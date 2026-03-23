export default class Cl_vTrabajador {
    inNombre;
    inHorasReg;
    inHorasExt;
    btProcesar;
    btCancelar;
    vista;
    constructor() {
        this.vista = document.getElementById("trabajador");
        this.inNombre = document.getElementById("trabajador_inNombre");
        this.inHorasReg = document.getElementById("trabajador_inHorasReg");
        this.inHorasExt = document.getElementById("trabajador_inHorasExt");
        this.btProcesar = document.getElementById("trabajador_btProcesar");
        this.btCancelar = document.getElementById("trabajador_btCancelar");
        this.mostrar();
    }
    get nombre() {
        return this.inNombre.value;
    }
    get horasReg() {
        return +this.inHorasReg.value;
    }
    get horasExt() {
        return +this.inHorasExt.value;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vTrabajador.js.map