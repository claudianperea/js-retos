const monto = 187_000

const denominacion100 = 100_000
const denominacion50 = 50_000
const denominacion20 = 20_000
const denominacion10 = 10_000
const denominacion5 = 5_000
const denominacion2 = 2_000
const denominacion1 = 1_000

let restante = monto
let totalPiezas = 0

const b100 = Math.floor(restante / denominacion100);
restante %= denominacion100;
totalPiezas += b100;

const b50 = Math.floor(restante / denominacion50);
restante %= denominacion50;
totalPiezas += b50;

const b20 = Math.floor(restante / denominacion20);
restante %= denominacion20;
totalPiezas += b20;

const b10 = Math.floor(restante / denominacion10);
restante %= denominacion10;
totalPiezas += b10;

const b5 = Math.floor(restante / denominacion5);
restante %= denominacion5;
totalPiezas += b5;

const b2 = Math.floor(restante / denominacion2);
restante %= denominacion2;
totalPiezas += b2;

const m1 = Math.floor(restante / denominacion1);
restante %= denominacion1;
totalPiezas += m1;

console.log(`Desglose de dinero:
$100.000 x ${b100}
$50.000 x ${b50}
$20.000 x ${b20}
$10.000 x ${b10}
$5.000 x ${b5}
$2.000 x ${b2}
$1.000 x ${m1}
Total de piezas: ${totalPiezas}`);
