export class GameClock {
    constructor() {
        if (GameClock.instance) {
            return GameClock.instance;
        }
        GameClock.instance = this;
        this.timeTick = 0;
        this.intervalId = null;
    }

    start(callback, intervalMs = 2000) {
        if (this.intervalId) {
            clearInterval(this.intervalId);
        }
        this.intervalId = setInterval(() => {
            this.timeTick++;
            callback();
        }, intervalMs);
    }

    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
}