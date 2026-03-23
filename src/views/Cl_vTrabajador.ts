export default class Cl_vTrabajador{
    inNombre: HTMLInputElement;
    inHorasReg: HTMLInputElement;
    inHorasExt: HTMLInputElement;
    btProcesar: HTMLButtonElement;
    btCancelar: HTMLButtonElement;
    vista: HTMLElement;
    constructor(){
        this.vista = document.getElementById("trabajador") as HTMLElement;
        this.inNombre = document.getElementById("trabajador_inNombre") as HTMLInputElement;
        this.inHorasReg = document.getElementById("trabajador_inHorasReg") as HTMLInputElement;
        this.inHorasExt = document.getElementById("trabajador_inHorasExt") as HTMLInputElement;
        this.btProcesar = document.getElementById("trabajador_btProcesar") as HTMLButtonElement;
        this.btCancelar = document.getElementById("trabajador_btCancelar") as HTMLButtonElement;
        this.mostrar();
    }
    get nombre(): string{
        return this.inNombre.value;
    }
    get horasReg(): number{
        return +this.inHorasReg.value;
    }
    get horasExt(): number{
        return +this.inHorasExt.value;
    }
    mostrar(): void{
        if(this.vista === null) return;
        this.vista.hidden = false;
    }
    ocultar(): void{
        if(this.vista === null) return;
        this.vista.hidden = true;
    }
}