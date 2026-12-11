export class BaseCommand {
    execute() {
        throw new Error("Método execute() deve ser implementado.");
    }
}

export class AlimentarCommand extends BaseCommand {
    constructor(game) {
        super();
        this.game = game;
    }

    execute() {
        this.game.state.alimentar(this.game);
        this.game.atualizarInterface();
    }
}

export class BrincarCommand extends BaseCommand {
    constructor(game) {
        super();
        this.game = game;
    }

    execute() {
        this.game.state.brincar(this.game);
        this.game.atualizarInterface();
    }
}

export class DormirCommand extends BaseCommand {
    constructor(game) {
        super();
        this.game = game;
    }

    execute() {
        this.game.state.dormir(this.game);
        this.game.atualizarInterface();
    }
}

export class CurarCommand extends BaseCommand {
    constructor(game) {
        super();
        this.game = game;
    }

    execute() {
        this.game.state.curar(this.game);
        this.game.atualizarInterface();
    }
}

export class CommandInvoker {
    constructor() {
        this.history = [];
    }

    executar(command) {
        command.execute();
        this.history.push(command);
    }
}