import { Subject } from "./patterns/Subject.js";
import { GameClock } from "./patterns/GameClock.js";
import { MoodFactory } from "./patterns/MoodFactory.js";
import { BaseStatusCalculator, ClimaSeveroDecorator } from "./patterns/StatusCalculator.js";
import { VivoState, CriticoState, GameOverState } from "./patterns/GameState.js";

export class MascoteGame extends Subject {
    constructor({
        clock = new GameClock(),
        moodFactory = new MoodFactory(),
        calculator = new ClimaSeveroDecorator(new BaseStatusCalculator()),
        initialState = new VivoState()
    } = {}) {
        super();
        this.clock = clock;
        this.moodFactory = moodFactory;
        this.calculator = calculator;

        this.status = { fome: 100, energia: 100, felicidade: 100 };
        this.state = initialState;
        this.state.aoEntrar(this);
    }

    setState(novoState) {
        this.state = novoState;
        this.state.aoEntrar(this);
    }

    iniciar() {
        this.atualizarInterface();
        this.clock.start(() => {
            this.passarTempo();
        }, 2000);
    }

    passarTempo() {
        this.state.passarTempo(this);
        this.atualizarInterface();
    }

    aplicarDecaimento() {
        this.status.fome = Math.max(0, this.calculator.calcularDecaimento(this.status.fome));
        this.status.energia = Math.max(0, this.calculator.calcularDecaimento(this.status.energia));
        this.status.felicidade = Math.max(0, this.calculator.calcularDecaimento(this.status.felicidade));
    }

    modificarStatus(chave, delta) {
        this.status[chave] = Math.max(0, Math.min(100, this.status[chave] + delta));
        this.avaliarEstado();
    }

    restaurarTudo() {
        this.status = { fome: 100, energia: 100, felicidade: 100 };
        this.setState(new VivoState());
    }

    reiniciar() {
        this.status = { fome: 100, energia: 100, felicidade: 100 };
        this.setState(new VivoState());
        this.clock.start(() => {
            this.passarTempo();
        }, 2000);
        this.atualizarInterface();
    }

    avaliarEstado() {
        const { fome, energia, felicidade } = this.status;

        if (fome <= 0 || energia <= 0 || felicidade <= 0) {
            if (!(this.state instanceof GameOverState)) {
                this.setState(new GameOverState());
            }
            return;
        }

        if (fome < 30 || energia < 30 || felicidade < 30) {
            if (!(this.state instanceof CriticoState)) {
                this.setState(new CriticoState());
            }
            return;
        }

        if (!(this.state instanceof VivoState)) {
            this.setState(new VivoState());
        }
    }

    atualizarInterface() {
        const humor = this.moodFactory.determinarHumor(this.status);
        this.notify({
            status: { ...this.status },
            humor,
            isGameOver: this.state.isGameOver
        });
    }
}