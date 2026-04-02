import { Celda } from './Objects/Celda';

export function buildMap(filas: number, cols: number): Celda[][] {
    // Paso 1: crear todas las celdas con canWay aleatorio
    const mapa: Celda[][] = Array.from({ length: filas }, (_, f) =>
        Array.from({ length: cols }, (_, c) => {
            const esInicio = f === 0 && c === 0;
            const esFin    = f === filas - 1 && c === cols - 1;
            return new Celda(f, c, (esInicio || esFin) ? true : undefined);
        })
    );

    // Paso 2: enlazar vecinos (solo si la celda vecina es libre)
    for (let f = 0; f < filas; f++) {
        for (let c = 0; c < cols; c++) {
            const celda = mapa[f][c];
            celda.up     = f > 0          ? mapa[f-1][c] : null;
            celda.right  = c < cols - 1   ? mapa[f][c+1] : null;
            celda.bottom = f < filas - 1  ? mapa[f+1][c] : null;
            celda.left   = c > 0          ? mapa[f][c-1] : null;
        }
    }

    return mapa;
}

export function dfs(
    mapa: Celda[][],
    actual: Celda,
    fin: Celda,
    visitado: boolean[][],
    camino: Celda[]
): boolean {
    // Llegamos al destino
    if (actual === fin) {
        camino.push(actual);
        return true;
    }

    visitado[actual.fila][actual.col] = true;
    camino.push(actual);

    for (const vecino of actual.getVecinos()) {
        if (!visitado[vecino.fila][vecino.col]) {
            if (dfs(mapa, vecino, fin, visitado, camino)) return true;
        }
    }

    // Backtrack: esta rama no llevó al fin
    camino.pop();
    return false;
}

export function buscarRuta(mapa: Celda[][]): Celda[] | null {
    const filas = mapa.length;
    const cols  = mapa[0].length;
    const inicio = mapa[0][0];
    const fin    = mapa[filas - 1][cols - 1];

    if (!inicio.canWay || !fin.canWay) return null;

    const visitado = Array.from({ length: filas }, () => Array(cols).fill(false));
    const camino: Celda[] = [];

    return dfs(mapa, inicio, fin, visitado, camino) ? camino : null;
}

export function printMapa(mapa: Celda[][], ruta: Celda[] | null): void {
    const enRuta = new Set(ruta?.map(c => `${c.fila},${c.col}`) ?? []);
    const cols   = mapa[0].length;

    console.log("\nMapa  ( S=inicio  E=fin  *=ruta  █=obstáculo  ·=libre )");
    console.log("   " + Array.from({ length: cols }, (_, i) => String(i).padStart(2)).join(" "));

    mapa.forEach((fila, f) => {
        const linea = fila.map((celda, c) => {
            if (f === 0 && c === 0)                         return " S";
            if (f === mapa.length - 1 && c === cols - 1)    return " E";
            if (enRuta.has(`${f},${c}`))                    return " *";
            if (!celda.canWay)                              return " █";
            return " ·";
        }).join("");
        console.log(String(f).padStart(2) + " " + linea);
    });
}
