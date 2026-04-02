export class Celda {
    canWay: boolean;
    fila: number;
    col: number;

    up:     Celda | null = null;
    right:  Celda | null = null;
    bottom: Celda | null = null;
    left:   Celda | null = null;

    constructor(fila: number, col: number, esLibre?: boolean) {
        this.fila   = fila;
        this.col    = col;
        // Si no se fuerza el valor, se genera aleatoriamente (~65% libre)
        this.canWay = esLibre !== undefined ? esLibre : Math.random() > 0.35;
    }

    // Devuelve los vecinos accesibles (no nulos y con canWay=true)
    getVecinos(): Celda[] {
        return [this.up, this.right, this.bottom, this.left]
            .filter((v): v is Celda => v !== null && v.canWay);
    }

    toString(): string {
        return `[${this.fila},${this.col}]`;
    }
}