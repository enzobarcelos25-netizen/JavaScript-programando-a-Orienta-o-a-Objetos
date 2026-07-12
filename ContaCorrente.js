import {Cliente} from "./Cliente.js"

export class ContaCorrente{
    static numeroDeContas = 0;
    _cliente;
    agencia;
     _saldo = 0;



    set cliente(novoValor){
        if(novoValor instanceof Cliente){
            this._cliente = novoValor
        } 
    }

    get saldo(){
        return this._saldo
    }
    

    constructor(cliente, agencia){
        this._cliente = cliente;
        this.agencia = agencia;
        ContaCorrente.numeroDeContas += 1;
    }
    
    sacar(valor){
    if(this._saldo >= valor){
        this._saldo -= valor
        return valor
    }
}

    depositar(valor){
        if(valor > 0){
            this._saldo += valor
            console.log(this._saldo)
        }
    }
    
    transferir(valor, conta){
        const valorSacado = this.sacar(valor)
        if (valorSacado !== undefined) {
            conta.depositar(valorSacado)
        }
    }
}
