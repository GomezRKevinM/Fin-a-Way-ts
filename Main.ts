import { buildMap, buscarRuta, printMapa, dfs} from "./Utils";

const FILAS = 8;
const COLS  = 10;

console.log("=== BÚSQUEDA DE RUTAS — TypeScript (class + DFS) ===");
console.log(`Mapa: ${FILAS}x${COLS}  |  Inicio: [0,0]  |  Fin: [${FILAS-1},${COLS-1}]`);

const mapa = buildMap(FILAS, COLS);
const ruta = buscarRuta(mapa);

printMapa(mapa, ruta);

console.log();
if (ruta) {
    console.log(`✔ Ruta encontrada (${ruta.length} pasos):`);
    console.log(ruta.map(c => c.toString()).join(" → "));
} else {
    console.log("✘ No existe camino del inicio al fin.");
}
