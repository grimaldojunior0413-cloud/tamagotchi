export class Subject {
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

export class ScreenObserver {
    update({ status, humor, isGameOver }) {
        document.getElementById('fome-val').innerText = Math.round(status.fome);
        document.getElementById('bar-fome').value = status.fome;

        document.getElementById('energia-val').innerText = Math.round(status.energia);
        document.getElementById('bar-energia').value = status.energia;

        document.getElementById('felicidade-val').innerText = Math.round(status.felicidade);
        document.getElementById('bar-felicidade').value = status.felicidade;

        const imgElement = document.getElementById('mascote-img');
        const statusHumorEl = document.getElementById('status-humor');
        const gameOverEl = document.getElementById('game-over');

        if (isGameOver) {
            if (imgElement) {
                imgElement.src = 'imagens/game over.jpg';
                imgElement.className = 'gameover';
            }
            if (statusHumorEl) {
                statusHumorEl.innerText = "Humor: Extinto";
            }
            if (gameOverEl) {
                gameOverEl.classList.remove('hidden');
            }
        } else {
            if (statusHumorEl) {
                statusHumorEl.innerText = `Humor: ${humor.nome}`;
            }
            if (imgElement) {
                imgElement.src = humor.imagem;
                imgElement.className = humor.classeCss;
            }
            if (gameOverEl) {
                gameOverEl.classList.add('hidden');
            }
        }
    }
}

git remote add origin https://github.com/grimaldojunior0413-cloud/tamagotchi.git
git branch -M main
git push -u origin main