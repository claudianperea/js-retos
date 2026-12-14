const km = 0;
const minutos = 45;
const factorConversion = 0.621371;

const millas = km * factorConversion;
const millasRedondeadas = Math.round(millas * 100) / 100;

const horas = Math.floor(minutos / 60);
const minutosRestantes = (minutos % 60);

const tiempoEnHoras = minutos / 60;
const velocidadPromedio = km / tiempoEnHoras;
const velocidadRedondeada = Math.round(velocidadPromedio * 10) / 10;

console.log(`Recorrido ${km} km (${millasRedondeadas} mi) | Duración ${horas} horas ${minutosRestantes} minutos | Velocidad ${velocidadRedondeada} km/h`);


