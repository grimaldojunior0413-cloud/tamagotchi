// ==========================================
// 1. SINGLETON: Gerenciador de Tempo / Mundo
// ==========================================
class GameClock {
    constructor() {
        if (GameClock.instance) {
            return GameClock.instance;
        }
        GameClock.instance = this;
        this.timeTick = 0;
    }

    start(callback) {
        setInterval(() => {
            this.timeTick++;
            callback();
        }, 2000); // Tenta atualizar a cada 2 segundos
    }
}

// ==========================================
// 2. STRATEGY: Comportamentos de Animação/Humor
// ==========================================
class NormalStrategy {
    analisar(status) { 
        return { nome: "Normal", classeCss: "idle", imagem: "imagens/normal.jpg" }; 
    }
}

class HurtStrategy {
    analisar(status) {
        if (status.fome < 30 || status.energia < 30) {
            return { nome: "Com Fome / Cansado", classeCss: "fome", imagem: "imagens/triste.jpg" };
        }
        return null;
    }
}

class AttackStrategy {
    analisar(status) {
        if (status.felicidade > 80) {
            return { nome: "Feliz / Energético", classeCss: "feliz", imagem: "imagens/feliz.jpg" };
        }
        return null;
    }
}

// ==========================================
// 3. FACTORY: Fábrica de Comportamento baseada no estado
// ==========================================
class MoodFactory {
    constructor() {
        // Ordem de prioridade das estratégias
        this.strategies = [
            new HurtStrategy(), 
            new AttackStrategy(), 
            new NormalStrategy()
        ];
    }

    determinarHumor(status) {
        for (let strat of this.strategies) {
            let resultado = strat.analisar(status);
            if (resultado) return resultado;
        }
        return { nome: "Normal", classeCss: "idle", imagem: "imagens/normal.jpg" };
    }
}

// ==========================================
// 4. OBSERVER: Notificador de Mudanças na Interface
// ==========================================
class Subject {
    constructor() {
        this.observers = [];
    }
    subscribe(observer) {
        this.observers.push(observer);
    }
    notify(data) {
        this.observers.forEach(obs => obs.update(data));
    }
}

class ScreenObserver {
    update(status) {
        document.getElementById('fome-val').innerText = Math.round(status.fome);
        document.getElementById('bar-fome').value = status.fome;
        
        document.getElementById('energia-val').innerText = Math.round(status.energia);
        document.getElementById('bar-energia').value = status.energia;
        
        document.getElementById('felicidade-val').innerText = Math.round(status.felicidade);
        document.getElementById('bar-felicidade').value = status.felicidade;
    }
}

// ==========================================
// 5. DECORATOR: Modificador de Decaimento de Status
// ==========================================
class BaseStatusCalculator {
    calcularDecaimento(valorAtual) {
        return valorAtual - 4; // Perda padrão a cada ciclo
    }
}

class ClimaSeveroDecorator {
    constructor(calculator) {
        this.calculator = calculator;
    }
    calcularDecaimento(valorAtual) {
        let base = this.calculator.calcularDecaimento(valorAtual);
        return base - 3; // O clima do ambiente acelera o desgaste do mascote
    }
}

// ==========================================
// Classe Principal do Jogo (Mascote Virtual)
// ==========================================
class MascoteGame extends Subject {
    constructor() {
        super();
        this.status = { fome: 100, energia: 100, felicidade: 100 };
        this.clock = new GameClock();
        this.moodFactory = new MoodFactory();
        this.calculator = new ClimaSeveroDecorator(new BaseStatusCalculator());
        
        this.subscribe(new ScreenObserver());
        
        this.clock.start(() => {
            this.passarTempo();
        });
    }

    passarTempo() {
        this.status.fome = Math.max(0, this.calculator.calcularDecaimento(this.status.fome));
        this.status.energia = Math.max(0, this.calculator.calcularDecaimento(this.status.energia));
        this.status.felicidade = Math.max(0, this.calculator.calcularDecaimento(this.status.felicidade));

        this.notify(this.status);
        this.atualizarVisual();
        this.verificarGameOver();
    }

    atualizarVisual() {
        let humor = this.moodFactory.determinarHumor(this.status);
        document.getElementById('status-humor').innerText = `Humor: ${humor.nome}`;
        
        // Altera a imagem dinamicamente com base na Factory e Strategy
        const imgElement = document.getElementById('mascote-img');
        if (imgElement) {
            imgElement.src = humor.imagem;
        }
    }

    alimentar() { 
        this.status.fome = Math.min(100, this.status.fome + 25); 
        this.notify(this.status); 
        this.atualizarVisual();
    }
    brincar() { 
        this.status.felicidade = Math.min(100, this.status.felicidade + 25); 
        this.notify(this.status); 
        this.atualizarVisual();
    }
    dormir() { 
        this.status.energia = Math.min(100, this.status.energia + 35); 
        this.notify(this.status); 
        this.atualizarVisual();
    }
    curar() { 
        this.status.fome = 100; 
        this.status.energia = 100; 
        this.status.felicidade = 100; 
        this.notify(this.status); 
        this.atualizarVisual();
    }

    verificarGameOver() {
        if (this.status.fome <= 0 || this.status.energia <= 0 || this.status.felicidade <= 0) {
            const imgElement = document.getElementById('mascote-img');
            if (imgElement) {
                imgElement.src = 'imagens/game over.jpg'; // Altera para a foto de morte
            }
            document.getElementById('status-humor').innerText = "Humor: Extinto";
            document.getElementById('game-over').classList.remove('hidden'); // Mostra a caixa de Game Over
        }
    }
}

// Inicializa a aplicação
const jogo = new MascoteGame();