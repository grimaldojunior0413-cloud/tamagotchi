export class BaseGameState {
    constructor(nome) {
        this.nome = nome;
        this.isGameOver = false;
    }

    aoEntrar(_game) {}

    passarTempo(game) {
        game.aplicarDecaimento();
        game.avaliarEstado();
    }

    alimentar(game) {
        game.modificarStatus("fome", 25);
    }

    brincar(game) {
        game.modificarStatus("felicidade", 25);
    }

    dormir(game) {
        game.modificarStatus("energia", 35);
    }

    curar(game) {
        game.restaurarTudo();
    }
}

export class VivoState extends BaseGameState {
    constructor() {
        super("Vivo");
    }
}

export class CriticoState extends BaseGameState {
    constructor() {
        super("Crítico");
    }

    // Em estado crítico, dormir recupera um pouco menos
    dormir(game) {
        game.modificarStatus("energia", 20);
    }
}

export class GameOverState extends BaseGameState {
    constructor() {
        super("Extinto");
        this.isGameOver = true;
    }

    aoEntrar(game) {
        game.clock.stop();
    }

    passarTempo(_game) {}
    alimentar(_game) {}
    brincar(_game) {}
    dormir(_game) {}

    curar(game) {
        game.reiniciar();
    }
}