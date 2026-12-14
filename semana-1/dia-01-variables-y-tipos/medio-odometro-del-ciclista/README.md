# Reto medio — Odómetro del ciclista

**Coder:** Claudia Andrea Perea Mosquera.

**Clan:** Tesla.

**Jornada:** AM

**Semana:** 01

**Día:** 01 — Variables y tipos.

## Contexto del problema:
Un club de ciclismo de Medellín registra cada salida con dos datos: los kilómetros recorridos y la duración en minutos. Quiere un pequeño programa que convierta esos datos en un resumen legible para sus miembros.

## Objetivo:
Transformar datos numéricos crudos en un resumen legible usando variables, operadores y template literals.
Aplicar los conceptos básicos de JavaScript relacionados con variables, constantes, operadores aritméticos, métodos matemáticos y template literals.

## Entradas
|Variable	|Tipo	|Descripción|
|---|---|---|
|km	|Number	|Kilómetros recorridos, mayores o iguales a cero.|
|minutos|	Number	|Duración total en minutos, expresada como un entero positivo.|
|factorConversion|	Number|	Constante de conversión equivalente a 0.621371.|

## Salida

El programa imprime un resumen con el siguiente formato:

```text
Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h
```

## 5. Restricciones

- No utilizar condicionales ni ciclos.
- Declarar las variables utilizando let o const.
- Utilizar nombres descriptivos en camelCase.
- Redondear las millas a dos decimales.
- Redondear la velocidad a un decimal.
- Utilizar un único template literal para mostrar el resumen.
- Asumir que los datos de entrada son válidos.

## 6. Análisis y fórmulas

```text
millas = km * factorConversion

millasRedondeadas = Redon(millas * 100) / 100

horas = Trunc(minutos / 60)

minutosRestantes = minutos MOD 60

tiempoEnHoras = minutos / 60

velocidadPromedio = km / tiempoEnHoras

velocidadRedondeada = Redon(velocidadPromedio * 10) / 10
```

## 7. Solución paso a paso

1. Declarar las constantes correspondientes a los kilómetros, minutos y factor de conversión.
2. Multiplicar los kilómetros por el factor de conversión para obtener las millas.
3. Redondear las millas utilizando Math.round().
4. Calcular las horas completas utilizando Math.floor().
5. Obtener los minutos restantes mediante el operador módulo.
6. Convertir los minutos totales a horas decimales.
7. Calcular la velocidad promedio y redondearla a un decimal.
8. Mostrar el resumen mediante un template literal.

## 8. Traza del algoritmo

Datos de entrada: 42.5 kilómetros y 125 minutos.

| Variable | Resultado |
|---|---:|
| km | 42.5 |
| minutos | 125 |
| factorConversion | 0.621371 |
| millas | 26.4082675 |
| millasRedondeadas | 26.41 |
| horas | 2 |
| minutosRestantes | 5 |
| tiempoEnHoras | 2.083333... |
| velocidadPromedio | 20.4 aprox. |
| velocidadRedondeada | 20.4 |

## 9. Tabla de pruebas

| Caso | Entrada (km, min) | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| 1 | 42.5, 125 | 26.41 mi / 2 h 5 min / 20.4 km/h | Pendiente |
| 2 | 10, 60 | 6.21 mi / 1 h 0 min / 10 km/h | Pendiente |
| 3 | 0, 45 | 0 mi / 0 h 45 min / 0 km/h | Pendiente |
| 4 | 25, 90 | 15.53 mi / 1 h 30 min / 16.7 km/h | Pendiente |
| 5 | 5, 15 | 3.11 mi / 0 h 15 min / 20 km/h | Pendiente |

## 10. Complejidad del algoritmo

### Complejidad temporal: O(1)

El algoritmo realiza una cantidad constante de operaciones aritméticas, independientemente de los valores ingresados. No utiliza ciclos ni procesos repetitivos.

### Complejidad espacial: O(1)

El algoritmo utiliza una cantidad fija de variables para almacenar los datos de entrada y los resultados de las operaciones. La memoria utilizada no aumenta en función de los valores ingresados.

## 11. Instrucciones de ejecución

Ubicarse en la carpeta del reto y ejecutar:

```bash
node index.js
```

Para realizar las diferentes pruebas, modificar las constantes km y minutos y ejecutar nuevamente el programa.
