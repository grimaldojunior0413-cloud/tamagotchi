export class NormalStrategy {
    analisar(status) {
        return { nome: "Normal", classeCss: "idle", imagem: "imagens/normal.jpg" };
    }
}

export class HurtStrategy {
    analisar(status) {
        if (status.fome < 30 || status.energia < 30) {
            return { nome: "Com Fome / Cansado", classeCss: "fome", imagem: "imagens/triste.jpg" };
        }
        return null;
    }
}

export class HappyStrategy {
    analisar(status) {
        if (status.felicidade > 80) {
            return { nome: "Feliz / Energético", classeCss: "feliz", imagem: "imagens/feliz.jpg" };
        }
        return null;
    }
}