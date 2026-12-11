import {
    AlimentarCommand,
    BrincarCommand,
    DormirCommand,
    CurarCommand,
    CommandInvoker
} from "./patterns/Commands.js";

export class MascoteFacade {
    constructor(game, invoker = new CommandInvoker()) {
        this.game = game;
        this.invoker = invoker;
    }

    iniciar() {
        this.game.iniciar();
    }

    alimentar() {
        this.invoker.executar(new AlimentarCommand(this.game));
    }

    brincar() {
        this.invoker.executar(new BrincarCommand(this.game));
    }

    dormir() {
        this.invoker.executar(new DormirCommand(this.game));
    }

    curar() {
        this.invoker.executar(new CurarCommand(this.game));
    }

    reiniciar() {
        this.game.reiniciar();
    }
}