export class BaseStatusCalculator {
    calcularDecaimento(valorAtual) {
        return valorAtual - 4; // Perda padrão a cada ciclo
    }
}

export class ClimaSeveroDecorator {
    constructor(calculator) {
        this.calculator = calculator;
    }

    calcularDecaimento(valorAtual) {
        const base = this.calculator.calcularDecaimento(valorAtual);
        return base - 3; // O clima do ambiente acelera o desgaste do mascote
    }
}