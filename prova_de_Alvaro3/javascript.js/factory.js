import { NormalStrategy, HurtStrategy, HappyStrategy } from "./MoodStrategies.js";

export class MoodFactory {
    constructor(strategies = null) {
        // Ordem de prioridade das estratégias
        this.strategies = strategies || [
            new HurtStrategy(),
            new HappyStrategy(),
            new NormalStrategy()
        ];
    }

    determinarHumor(status) {
        for (const strat of this.strategies) {
            const resultado = strat.analisar(status);
            if (resultado) return resultado;
        }
        return { nome: "Normal", classeCss: "idle", imagem: "imagens/normal.jpg" };
    }
}