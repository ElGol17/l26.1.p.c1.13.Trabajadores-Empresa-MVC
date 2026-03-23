export default class Cl_mTrabajador{
    private _nombre: string;
    private _horasReg: number;
    private _horasExt: number;
    constructor({nombre, horasReg, horasExt}: {nombre: string, horasReg: number, horasExt: number}){
        this._nombre = nombre;
        this._horasReg = horasReg;
        this._horasExt = horasExt;
    }
    set nombre(nombre: string){
        this._nombre = nombre;
    }
    get nombre(): string{
        return this._nombre;
    }
    set horasReg(horasReg: number){
        this._horasReg = horasReg;
    }
    get horasReg(): number{
        return this._horasReg;
    }
    set horasExt(horasExt: number){
        this._horasExt = horasExt;
    }
    get horasExt(): number{
        return this._horasExt;
    }
    salario(): number{
        return this._horasReg*10 + this._horasExt*25;
    }
}