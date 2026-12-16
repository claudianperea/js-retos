# Reto difícil — Cajero sin ciclos: desglose de billetes

## Información general

- **Coder:** Claudia Andrea Perea Mosquera
- **Clan:** Tesla
- **Jornada:** AM
- **Semana:** 01
- **Día:** 01 — Variables y tipos
- **Lenguaje:** JavaScript
- **Nivel:** Difícil

---

## 1. Descripción

Un cajero automático de prueba necesita entregar una cantidad de dinero utilizando la menor cantidad de billetes y monedas posible.

Para realizar el desglose, dispone de las siguientes denominaciones:

- Billetes de $100.000.
- Billetes de $50.000.
- Billetes de $20.000.
- Billetes de $10.000.
- Billetes de $5.000.
- Billetes de $2.000.
- Monedas de $1.000.

El programa debe calcular cuántas unidades de cada denominación se necesitan para completar el monto solicitado, comenzando siempre por la denominación de mayor valor.

## 2. Objetivo

Desarrollar un algoritmo que permita desglosar una cantidad de dinero utilizando una estrategia voraz, aplicando divisiones enteras, operadores de residuo y asignaciones compuestas en JavaScript.

El algoritmo debe calcular la cantidad de billetes y monedas de cada denominación, actualizar el monto restante y determinar el total de piezas entregadas.

## 3. Entrada

El programa recibe un único dato:

| Variable | Tipo de dato | Descripción                                     | Valor de prueba |
| -------- | ------------ | ----------------------------------------------- | --------------: |
| `monto`  | Number       | Cantidad de dinero que debe entregar el cajero. |          187000 |

El monto debe cumplir las siguientes condiciones:

- Ser un número entero.
- Ser mayor o igual a cero.
- Ser múltiplo de 1.000.

### 4. Salida

El programa debe imprimir siete líneas correspondientes a las denominaciones y una línea final con el total de piezas.

Para una entrada de $187.000, el resultado esperado es:

```text
Desglose de dinero:
$100.000 x 1
$50.000 x 1
$20.000 x 1
$10.000 x 1
$5.000 x 1
$2.000 x 1
$1.000 x 0
Total de piezas: 6
```

## 5. Restricciones

- No utilizar ciclos (`for`, `while`, `do while`).
- No utilizar arreglos.
- No utilizar condicionales (`if`, `else`, `switch`).
- Utilizar una línea de cálculo por denominación.
- Utilizar `Math.floor()` para obtener las cantidades enteras.
- Actualizar el monto restante utilizando `%=` o `-=`.
- Utilizar `+=` para acumular el total de piezas.
- Mostrar todas las denominaciones, incluso cuando su cantidad sea cero.
- Utilizar nombres descriptivos en camelCase.
- Construir la salida mediante template literals.

## Proceso

1. Declarar las constantes correspondientes a las siete denominaciones.
2. Crear una variable `restante` con el valor inicial del monto.
3. Dividir el monto restante entre la denominación de mayor valor.
4. Utilizar `Math.floor()` para obtener la cantidad de unidades completas.
5. Actualizar el monto restante utilizando el operador `%=` .
6. Repetir manualmente el procedimiento para cada denominación, de mayor a menor.
7. Acumular la cantidad de piezas utilizando `+=`.
8. Mostrar el desglose y el total de piezas.

## 6. Estrategia voraz (Greedy)

La estrategia voraz es una técnica de resolución de problemas que consiste en tomar la mejor decisión disponible en cada paso, esperando conseguir una solución óptima al finalizar el proceso.

En este ejercicio, la mejor decisión consiste en utilizar primero los billetes de mayor denominación.

El algoritmo trabaja de la siguiente manera:

1. Identifica la denominación de mayor valor.
2. Calcula cuántos billetes de esa denominación puede entregar.
3. Descuenta del monto el valor correspondiente.
4. Continúa con la siguiente denominación.
5. Repite el procedimiento hasta llegar a la moneda de menor valor.

### ¿Por qué funciona con estas denominaciones?

Las denominaciones disponibles son:

100.000, 50.000, 20.000, 10.000, 5.000, 2.000 y 1.000.

Cada denominación es múltiplo de la siguiente, o se combina de forma que permite completar cualquier monto múltiplo de 1.000 con la menor cantidad de piezas.

Por ejemplo, si el cajero debe entregar $187.000:

- Primero entrega un billete de $100.000.
- Después entrega uno de $50.000.
- Continúa con uno de $20.000.
- Después uno de $10.000.
- Luego uno de $5.000.
- Finalmente uno de $2.000.

El monto queda en cero después de entregar seis piezas.

Utilizar primero las denominaciones mayores evita reemplazar un billete de mayor valor por varias piezas de menor valor.

## 7. Fórmulas matemáticas

Para cada denominación se utilizan dos operaciones principales.

### Cantidad de billetes o monedas

```text
cantidad = Trunc(restante / denominacion)
```

En JavaScript:

```javascript
const b100 = Math.floor(restante / denominacion);
```

### Actualización del monto restante

```text
restante = restante MOD denominacion
```

En JavaScript:

```javascript
restante %= denominacion;
```

### Acumulación del total de piezas

```text
totalPiezas = totalPiezas + cantidad
```

En JavaScript:

```javascript
totalPiezas += cantidad;
```

Estas operaciones se aplican manualmente a las siete denominaciones, comenzando por la de mayor valor.

## 8. Pseudocódigo en PSeInt

Antes de implementar la solución en JavaScript, se organiza la lógica mediante pseudocódigo.

```pseint
Algoritmo CajeroSinCiclos

    Definir monto, restante Como Entero
    Definir totalPiezas Como Entero

    Definir b100, b50, b20, b10 Como Entero
    Definir b5, b2, m1 Como Entero

    monto <- 187000

    restante <- monto
    totalPiezas <- 0

    b100 <- Trunc(restante / 100000)
    restante <- restante MOD 100000
    totalPiezas <- totalPiezas + b100

    b50 <- Trunc(restante / 50000)
    restante <- restante MOD 50000
    totalPiezas <- totalPiezas + b50

    b20 <- Trunc(restante / 20000)
    restante <- restante MOD 20000
    totalPiezas <- totalPiezas + b20

    b10 <- Trunc(restante / 10000)
    restante <- restante MOD 10000
    totalPiezas <- totalPiezas + b10

    b5 <- Trunc(restante / 5000)
    restante <- restante MOD 5000
    totalPiezas <- totalPiezas + b5

    b2 <- Trunc(restante / 2000)
    restante <- restante MOD 2000
    totalPiezas <- totalPiezas + b2

    m1 <- Trunc(restante / 1000)
    restante <- restante MOD 1000
    totalPiezas <- totalPiezas + m1

    Escribir "Desglose de dinero:"
    Escribir "$100.000 x ", b100
    Escribir "$50.000 x ", b50
    Escribir "$20.000 x ", b20
    Escribir "$10.000 x ", b10
    Escribir "$5.000 x ", b5
    Escribir "$2.000 x ", b2
    Escribir "$1.000 x ", m1
    Escribir "Total de piezas: ", totalPiezas

FinAlgoritmo
```

## 9. Desarrollo de la solución paso a paso

### Paso 1. Declaración de constantes

Se declaran las denominaciones disponibles utilizando `const`.

```javascript
const monto = 187_000;

const denominacion100 = 100_000;
const denominacion50 = 50_000;
const denominacion20 = 20_000;
const denominacion10 = 10_000;
const denominacion5 = 5_000;
const denominacion2 = 2_000;
const denominacion1 = 1_000;
```

Se utiliza el separador numérico `_` para facilitar la lectura de cantidades grandes.

Por ejemplo:

```javascript
100_000 === 100000; // true
```

El guion bajo no cambia el valor numérico.

### Paso 2. Inicializar las variables

```javascript
let restante = monto;
let totalPiezas = 0;
```

Se utiliza `let` porque ambas variables necesitan actualizar sus valores durante la ejecución.

- `restante`: almacena el dinero que todavía falta por entregar.
- `totalPiezas`: acumula la cantidad de billetes y monedas entregados.

### Paso 3. Calcular los billetes de $100.000

```javascript
const b100 = Math.floor(restante / denominacion100);
restante %= denominacion100;
totalPiezas += b100;
```

Se divide el monto restante entre 100.000 para conocer cuántos billetes de esa denominación se pueden entregar.

Después se actualiza el monto restante utilizando `%=` y se acumula la cantidad de billetes en `totalPiezas`.

### Paso 4. Calcular los billetes de $50.000

```javascript
const b50 = Math.floor(restante / denominacion50);
restante %= denominacion50;
totalPiezas += b50;
```

Se utiliza el monto restante después de entregar los billetes de $100.000.

### Paso 5. Calcular los billetes de $20.000

```javascript
const b20 = Math.floor(restante / denominacion20);
restante %= denominacion20;
totalPiezas += b20;
```

Se calcula cuántos billetes de $20.000 se pueden entregar con el dinero que todavía queda.

### Paso 6. Calcular los billetes de $10.000

```javascript
const b10 = Math.floor(restante / denominacion10);
restante %= denominacion10;
totalPiezas += b10;
```

Se obtiene la cantidad de billetes de $10.000 y se actualiza nuevamente el monto restante.

### Paso 7. Calcular los billetes de $5.000

```javascript
const b5 = Math.floor(restante / denominacion5);
restante %= denominacion5;
totalPiezas += b5;
```

Se calcula la cantidad de billetes de $5.000 disponibles para completar el monto.

### Paso 8. Calcular los billetes de $2.000

```javascript
const b2 = Math.floor(restante / denominacion2);
restante %= denominacion2;
totalPiezas += b2;
```

Se calcula la cantidad de billetes de $2.000 que se necesitan.

### Paso 9. Calcular las monedas de $1.000

```javascript
const m1 = Math.floor(restante / denominacion1);
restante %= denominacion1;
totalPiezas += m1;
```

Se utiliza la última denominación disponible para completar el monto.

### Paso 10. Mostrar los resultados

Se utiliza un template literal para imprimir todas las denominaciones y el total de piezas en una sola salida.

```javascript
console.log(`Desglose de dinero:
$100.000 x ${b100}
$50.000 x ${b50}
$20.000 x ${b20}
$10.000 x ${b10}
$5.000 x ${b5}
$2.000 x ${b2}
$1.000 x ${m1}
Total de piezas: ${totalPiezas}`);
```

## 10. Traza del algoritmo: ejemplo de $187.000

La traza permite observar cómo cambia el monto restante después de utilizar cada denominación.

### Datos de entrada

```text
monto = 187000
restante = 187000
totalPiezas = 0
```

### Tabla de seguimiento (traza)

| Paso | Denominación | Restante antes | División entera   | Piezas obtenidas | Restante después | Total piezas |
| ---: | -----------: | -------------: | ----------------- | ---------------: | ---------------: | -----------: |
|    1 |     $100.000 |        187.000 | 187.000 / 100.000 |                1 |           87.000 |            1 |
|    2 |      $50.000 |         87.000 | 87.000 / 50.000   |                1 |           37.000 |            2 |
|    3 |      $20.000 |         37.000 | 37.000 / 20.000   |                1 |           17.000 |            3 |
|    4 |      $10.000 |         17.000 | 17.000 / 10.000   |                1 |            7.000 |            4 |
|    5 |       $5.000 |          7.000 | 7.000 / 5.000     |                1 |            2.000 |            5 |
|    6 |       $2.000 |          2.000 | 2.000 / 2.000     |                1 |                0 |            6 |
|    7 |       $1.000 |              0 | 0 / 1.000         |                0 |                0 |            6 |

### Explicación de la traza

En el primer paso, el cajero recibe $187.000.

Divide esa cantidad entre $100.000 y obtiene un billete. El residuo es $87.000.

Después utiliza ese restante para calcular los billetes de $50.000. Obtiene uno y quedan $37.000.

El procedimiento continúa hasta llegar a la última denominación.

Al finalizar, el monto restante es cero y el total de piezas entregadas es seis.

### Resultado

```text
Desglose de dinero:
$100.000 x 1
$50.000 x 1
$20.000 x 1
$10.000 x 1
$5.000 x 1
$2.000 x 1
$1.000 x 0
Total de piezas: 6
```

## 11. Pruebas del algoritmo

Se plantean seis casos de prueba: los cuatro ejemplos del enunciado y dos casos adicionales.

| Caso | Descripción                                |   Monto | Resultado esperado                                                                                  | Resultado obtenido | Estado       |
| ---- | ------------------------------------------ | ------: | --------------------------------------------------------------------------------------------------- | ------------------ | ------------ |
| 1    | Desglose normal                            | 187.000 | 1 de 100.000, 1 de 50.000, 1 de 20.000, 1 de 10.000, 1 de 5.000, 1 de 2.000 y 0 de 1.000. Total: 6. | Pendiente          | Sin ejecutar |
| 2    | Monto pequeño                              |   9.000 | 0 de 100.000, 0 de 50.000, 0 de 20.000, 0 de 10.000, 1 de 5.000, 2 de 2.000 y 0 de 1.000. Total: 3. | Pendiente          | Sin ejecutar |
| 3    | Caso borde: monto cero                     |       0 | Todas las denominaciones en 0. Total: 0.                                                            | Pendiente          | Sin ejecutar |
| 4    | Caso borde: monto mínimo                   |   1.000 | 0 de 100.000, 0 de 50.000, 0 de 20.000, 0 de 10.000, 0 de 5.000, 0 de 2.000 y 1 de 1.000. Total: 1. | Pendiente          | Sin ejecutar |
| 5    | Caso propio: dos billetes de 100.000       | 200.000 | 2 de 100.000 y 0 de las demás denominaciones. Total: 2.                                             | Pendiente          | Sin ejecutar |
| 6    | Caso propio: combinación de denominaciones |  76.000 | 0 de 100.000, 1 de 50.000, 1 de 20.000, 0 de 10.000, 1 de 5.000, 0 de 2.000 y 1 de 1.000. Total: 4. | Pendiente          | Sin ejecutar |

### Resultados esperados en consola

**Caso 1: monto de $187.000**

```text
Desglose de dinero:
$100.000 x 1
$50.000 x 1
$20.000 x 1
$10.000 x 1
$5.000 x 1
$2.000 x 1
$1.000 x 0
Total de piezas: 6
```

**Caso 2: monto de $9.000**

```text
Desglose de dinero:
$100.000 x 0
$50.000 x 0
$20.000 x 0
$10.000 x 0
$5.000 x 1
$2.000 x 2
$1.000 x 0
Total de piezas: 3
```

**Caso 3: monto de $0**

```text
Desglose de dinero:
$100.000 x 0
$50.000 x 0
$20.000 x 0
$10.000 x 0
$5.000 x 0
$2.000 x 0
$1.000 x 0
Total de piezas: 0
```

**Caso 4: monto de $1.000**

```text
Desglose de dinero:
$100.000 x 0
$50.000 x 0
$20.000 x 0
$10.000 x 0
$5.000 x 0
$2.000 x 0
$1.000 x 1
Total de piezas: 1
```

**Caso 5: monto de $200.000**

```text
Desglose de dinero:
$100.000 x 2
$50.000 x 0
$20.000 x 0
$10.000 x 0
$5.000 x 0
$2.000 x 0
$1.000 x 0
Total de piezas: 2
```

**Caso 6: monto de $76.000**

```text
Desglose de dinero:
$100.000 x 0
$50.000 x 1
$20.000 x 1
$10.000 x 0
$5.000 x 1
$2.000 x 0
$1.000 x 1
Total de piezas: 4
```

## 12. Complejidad del algoritmo — Big O

### Complejidad temporal: O(1)

La complejidad temporal es constante porque el algoritmo realiza una cantidad fija de operaciones.

Aunque el monto aumente, siempre se procesan las mismas siete denominaciones.

No se utilizan ciclos ni recursividad, por lo que la cantidad de operaciones no depende del tamaño del monto ingresado.

Por esta razón, la complejidad temporal es O(1).

### Complejidad espacial: O(1)

La complejidad espacial también es constante porque se utilizan variables individuales para almacenar las cantidades de billetes, monedas, el monto restante y el total de piezas.

No se crean arreglos ni estructuras de datos cuyo tamaño dependa del monto ingresado.

Por esta razón, la complejidad espacial es O(1).

| Tipo de complejidad | Notación | Justificación                                                                       |
| ------------------- | -------- | ----------------------------------------------------------------------------------- |
| Temporal            | O(1)     | Siempre se procesan siete denominaciones mediante una cantidad fija de operaciones. |
| Espacial            | O(1)     | Se utiliza una cantidad fija de variables, independientemente del monto.            |

## 13. Estructura del proyecto

```text
js-retos/
└── semana-01/
    └── dia-01-variables-y-tipos/
        └── dificil-cajero-sin-ciclos/
            ├── README.md
            └── index.js
```

## 14. Instrucciones de ejecución

Para ejecutar el programa es necesario tener Node.js instalado.

Desde la raíz del repositorio, ingresar a la carpeta del reto:

```bash
cd semana-01/dia-01-variables-y-tipos/dificil-cajero-sin-ciclos
```

Ejecutar el archivo JavaScript:

```bash
node index.js
```

Para realizar las diferentes pruebas, modificar el valor de la constante `monto`, guardar el archivo y ejecutar nuevamente el programa.

## 15. Limitaciones

El programa no valida si el monto ingresado cumple las condiciones del ejercicio.

Se asume que el monto es un entero mayor o igual a cero y múltiplo de 1.000.

Tampoco permite ingresar cantidades directamente desde la consola, ya que los datos se modifican manualmente en el archivo `index.js`.

Estas limitaciones corresponden a las restricciones establecidas en el reto.

## 16. Aprendizajes

Este ejercicio permite fortalecer el manejo de operadores aritméticos y asignaciones compuestas en JavaScript.

También permite comprender la diferencia entre división entera y residuo, especialmente al utilizar `Math.floor()` y el operador `%`.

Uno de los aprendizajes principales es la estrategia voraz, que consiste en tomar primero la denominación de mayor valor para conseguir un desglose con la menor cantidad de piezas.

Finalmente, el reto permite comprender cómo un algoritmo puede resolver un problema sin utilizar ciclos ni condicionales, manteniendo una complejidad temporal y espacial constante.

## 17. Conclusión

El algoritmo desarrollado permite desglosar una cantidad de dinero utilizando las denominaciones disponibles, comenzando por las de mayor valor.

Mediante divisiones enteras, residuos y asignaciones compuestas se calcula la cantidad de billetes y monedas necesarias, se actualiza el monto restante y se obtiene el total de piezas entregadas.

La solución aplica correctamente la estrategia voraz para el conjunto de denominaciones establecido y cumple con las restricciones de programación del reto.

