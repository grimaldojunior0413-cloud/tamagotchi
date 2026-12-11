import { GameClock } from "./singleton.js";
import { MoodFactory } from "./factory.js";
import { BaseStatusCalculator, ClimaSeveroDecorator } from "./decorator.js";
import { VivoState } from "./state.js";
import { ScreenObserver } from "./observer.js";
import { CommandInvoker } from "./command.js";
import { MascoteGame } from "./mascotegame.js";
import { MascoteFacade } from "./facede.js";

const clock = new GameClock();
const moodFactory = new MoodFactory();
const calculator = new ClimaSeveroDecorator(new BaseStatusCalculator());
const initialState = new VivoState();

const game = new MascoteGame({
    clock,
    moodFactory,
    calculator,
    initialState
});

game.subscribe(new ScreenObserver());

const jogo = new MascoteFacade(game, new CommandInvoker());
jogo.iniciar();

window.jogo = jogo;