# Objetos en JavaScript · Pruebas de escritorio

Abre index.html y selecciona el ejercicio. La salida aparece en la página y en la consola. En las tablas, «—» indica que no se escribe una clave. Las lecturas conservan el estado mostrado.

## 1. Ficha del aprendiz

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| nombre | undefined | `{"nombre":"Valentina Rojas"}` | Valentina Rojas |
| edad | undefined | `{"nombre":"Valentina Rojas","edad":19}` | 19 |
| ficha | undefined | `{"nombre":"Valentina Rojas","edad":19,"ficha":"2847561"}` | 2847561 |
| programa | undefined | `{"nombre":"Valentina Rojas","edad":19,"ficha":"2847561","programa":"Análisis y Desarrollo de Software"}` | Análisis y Desarrollo de Software |
| mayorDeEdad | undefined | `{"nombre":"Valentina Rojas","edad":19,"ficha":"2847561","programa":"Análisis y Desarrollo de Software","mayorDeEdad":true}` | 19 ≥ 18 → sí |

**Caso límite.** A los 17 años se muestra «no». A los 18 se muestra «sí».

## 2. Actualizar perfil

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| barrio | "La Playa" | `{"nombre":"Jorge Díaz","telefono":"3001234567","barrio":"Pablo VI","ciudad":"San Gil"}` | Actualizado: barrio = Pablo VI |
| correo | — | `{"nombre":"Jorge Díaz","telefono":"3001234567","barrio":"Pablo VI","ciudad":"San Gil"}` | El dato correo no existe |
| fin | — | `{"nombre":"Jorge Díaz","telefono":"3001234567","barrio":"Pablo VI","ciudad":"San Gil"}` | Mostrar perfil final |

**Caso límite.** Una clave heredada como constructor también se rechaza.

## 3. Producto en oferta

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| Original | — | `{"nombre":"Morral","precio":85000,"stock":12}` | Morral - $85000 - 12 unidades |
| Guardar precio | undefined | `{"nombre":"Morral","precio":85000,"stock":12,"precioAnterior":85000}` | Se trabaja en otra copia |
| 20 % | 85000 | `{"nombre":"Morral","precio":68000,"stock":12,"precioAnterior":85000}` | Morral - $68000 (antes $85000) - 12 unidades |

**Caso límite.** Con 100 % queda en $0 y el original conserva $85000.

## 4. Reserva

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| 2 adultos | — | `{"cliente":"Camila Peña","adultos":2,"actividad":"Rafting río Fonce","seguro":true}` | $140000 |
| Sí, 1 | undefined | `{"cliente":"Camila Peña","adultos":2,"actividad":"Rafting río Fonce","seguro":true,"menores":1}` | Se suman $50000 |
| Rechaza seguro | true | `{"cliente":"Camila Peña","adultos":2,"actividad":"Rafting río Fonce","menores":1}` | Seguro: no incluido. Total: $190000 |

**Caso límite.** Dos adultos con seguro y sin menores pagan $156000.

## 5. Boletín de notas

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| matematicas 4.2 | — | `{"matematicas":4.2,"ingles":3.1,"programacion":4.8,"etica":3.9}` | Suma 4.2. Mejor: matematicas |
| ingles 3.1 | — | `{"matematicas":4.2,"ingles":3.1,"programacion":4.8,"etica":3.9}` | Suma 7.3. Mejor: matematicas |
| programacion 4.8 | — | `{"matematicas":4.2,"ingles":3.1,"programacion":4.8,"etica":3.9}` | Suma 12.1. Mejor: programacion |
| etica 3.9 | — | `{"matematicas":4.2,"ingles":3.1,"programacion":4.8,"etica":3.9}` | Suma 16.0. Mejor: programacion |
| 16 / 4 | — | `{"matematicas":4.2,"ingles":3.1,"programacion":4.8,"etica":3.9}` | Promedio: 4.0. Por reforzar: ingles |

**Caso límite.** Al agregar fisica con 5, el promedio pasa a 4.2 y fisica es la mejor materia.

## 6. Glosario

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| API → api | — | `{"api":"Conjunto de reglas para que dos programas se comuniquen.","servidor":"Programa que recibe peticiones y devuelve respuestas.","ruta":"Dirección a la que llega una petición, como /productos.","middleware":"Función que se ejecuta entre la petición y la respuesta.","endpoint":"Combinación de un método HTTP y una ruta."}` | Conjunto de reglas para que dos programas se comuniquen. |
| cookie → sí | undefined | `{"api":"Conjunto de reglas para que dos programas se comuniquen.","servidor":"Programa que recibe peticiones y devuelve respuestas.","ruta":"Dirección a la que llega una petición, como /productos.","middleware":"Función que se ejecuta entre la petición y la respuesta.","endpoint":"Combinación de un método HTTP y una ruta.","cookie":"Dato pequeño que el servidor guarda en el navegador."}` | Agregado |
| fin | — | `{"api":"Conjunto de reglas para que dos programas se comuniquen.","servidor":"Programa que recibe peticiones y devuelve respuestas.","ruta":"Dirección a la que llega una petición, como /productos.","middleware":"Función que se ejecuta entre la petición y la respuesta.","endpoint":"Combinación de un método HTTP y una ruta.","cookie":"Dato pequeño que el servidor guarda en el navegador."}` | El glosario tiene 6 términos |

**Caso límite.** Si se rechaza la adición de cookie, quedan 5 términos.

## 7. Contador de palabras

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| el | undefined | `{"el":1}` | el: 1 |
| que | undefined | `{"el":1,"que":1}` | que: 1 |
| madruga | undefined | `{"el":1,"que":1,"madruga":1}` | madruga: 1 |
| dios | undefined | `{"el":1,"que":1,"madruga":1,"dios":1}` | dios: 1 |
| lo | undefined | `{"el":1,"que":1,"madruga":1,"dios":1,"lo":1}` | lo: 1 |
| ayuda | undefined | `{"el":1,"que":1,"madruga":1,"dios":1,"lo":1,"ayuda":1}` | ayuda: 1 |
| y | undefined | `{"el":1,"que":1,"madruga":1,"dios":1,"lo":1,"ayuda":1,"y":1}` | y: 1 |
| el | 1 | `{"el":2,"que":1,"madruga":1,"dios":1,"lo":1,"ayuda":1,"y":1}` | el: 2 |
| que | 1 | `{"el":2,"que":2,"madruga":1,"dios":1,"lo":1,"ayuda":1,"y":1}` | que: 2 |
| no | undefined | `{"el":2,"que":2,"madruga":1,"dios":1,"lo":1,"ayuda":1,"y":1,"no":1}` | no: 1 |
| madruga | 1 | `{"el":2,"que":2,"madruga":2,"dios":1,"lo":1,"ayuda":1,"y":1,"no":1}` | madruga: 2 |
| también | undefined | `{"el":2,"que":2,"madruga":2,"dios":1,"lo":1,"ayuda":1,"y":1,"no":1,"también":1}` | también: 1 |
| Empate | — | `{"el":2,"que":2,"madruga":2,"dios":1,"lo":1,"ayuda":1,"y":1,"no":1,"también":1}` | Palabras distintas: 9. Más repetida: el (2 veces) |

**Caso límite.** «Sol  SOL» produce una palabra con dos apariciones.

## 8. Inventario

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| empanadas ×10 | 35 | `{"arepas":20,"empanadas":25,"jugos":15,"tintos":40}` | Quedan 25 |
| jugos ×15 | 15 | `{"arepas":20,"empanadas":25,"jugos":0,"tintos":40}` | Quedan 0 |
| pandebono | — | `{"arepas":20,"empanadas":25,"jugos":0,"tintos":40}` | No vendemos pandebono |
| arepas ×30 | — | `{"arepas":20,"empanadas":25,"jugos":0,"tintos":40}` | Solo quedan 20 arepas |
| fin | — | `{"arepas":20,"empanadas":25,"jugos":0,"tintos":40}` | Agotados: jugos |

**Caso límite.** La venta superior a las existencias se rechaza sin descontar unidades.

## 9. Ficha con dirección

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| Antes | — | `{"nombre":"Laura Gómez","telefonos":["3104567890","6077241234"],"direccion":{"calle":"Calle 12 # 9-45","barrio":"Centro","ciudad":"San Gil"}}` | Calle 12 # 9-45, Centro, San Gil |
| Teléfono | ["3104567890","6077241234"] | `{"nombre":"Laura Gómez","telefonos":["3104567890","6077241234","3158889900"],"direccion":{"calle":"Calle 12 # 9-45","barrio":"Centro","ciudad":"San Gil"}}` | Se agrega al final |
| Después | {"calle":"Calle 12 # 9-45","barrio":"Centro","ciudad":"San Gil"} | `{"nombre":"Laura Gómez","telefonos":["3104567890","6077241234","3158889900"],"direccion":{"calle":"Carrera 5 # 20-10","barrio":"Villa Olímpica","ciudad":"San Gil"}}` | Carrera 5 # 20-10, Villa Olímpica, San Gil |
| Pedro | — | `{"nombre":"Pedro Ruiz","telefonos":[]}` | Ciudad de Pedro Ruiz: sin dirección |

**Caso límite.** La falta de dirección se comprueba antes de acceder a ciudad.

## 10. El clon que no era clon

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| A. copia1 = pedido | — | `{"cliente":"Ana","total":30000,"entrega":{"barrio":"Centro","hora":"7:00 pm"}}` | Misma referencia |
| copia1.total | 30000 | `{"cliente":"Ana","total":45000,"entrega":{"barrio":"Centro","hora":"7:00 pm"}}` | Cambia pedido |
| copia2.cliente | "Ana" | `{"cliente":"Luis","total":45000,"entrega":{"barrio":"Centro","hora":"7:00 pm"}}` | Solo cambia copia2 |
| Entrega compartida | {"barrio":"Centro","hora":"7:00 pm"} | `{"cliente":"Ana","total":45000,"entrega":{"barrio":"La Playa","hora":"7:00 pm"}}` | 45000 Ana La Playa |
| B. Original | — | `{"cliente":"Ana","total":30000,"entrega":{"barrio":"Centro","hora":"7:00 pm"}}` | Barrio del original: Centro |
| Copia independiente | {"barrio":"Centro","hora":"7:00 pm"} | `{"cliente":"Ana","total":30000,"entrega":{"barrio":"La Playa","hora":"7:00 pm"}}` | Barrio de la copia: La Playa |

**Caso límite.** Cambiar la hora de la copia profunda conserva la hora original.

## 11. Domicilio

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| empanada ×3 | undefined | `{"empanada":3}` | $7500 |
| jugo ×2 | undefined | `{"empanada":3,"jugo":2}` | $8000 |
| empanada ×1 | 3 | `{"empanada":4,"jugo":2}` | 4 empanadas = $10000 |
| hamburguesa | — | `{"empanada":4,"jugo":2}` | No está en el menú |
| fin | — | `{"empanada":4,"jugo":2}` | Subtotal: $18000. Domicilio: $3000. Total: $21000 |

**Caso límite.** Con 5 jugos el subtotal es $20000 y el envío es gratis.

## 12. Comparación

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| Comparar claves y valores | — | `{"a":{"nombre":"Morral","precio":85000},"b":{"nombre":"Morral","precio":85000}}` | true |
| Comparar claves y valores | — | `{"a":{"nombre":"Morral","precio":85000},"b":{"nombre":"Morral","precio":80000}}` | false |
| Comparar claves y valores | — | `{"a":{"nombre":"Morral","precio":85000},"b":{"nombre":"Morral","precio":85000,"stock":12}}` | false |
| Comparar claves y valores | — | `{"a":{"nombre":"Morral","precio":85000},"b":{"precio":85000,"nombre":"Morral"}}` | true |

**Caso límite.** Dos objetos vacíos se consideran iguales.

## 13. Boletín 2.0

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| matematicas 4.2 | — | `{"matematicas":4.2,"ingles":3.1,"programacion":4.8,"etica":3.9}` | Suma 4.2. Mejor: matematicas |
| ingles 3.1 | — | `{"matematicas":4.2,"ingles":3.1,"programacion":4.8,"etica":3.9}` | Suma 7.3. Mejor: matematicas |
| programacion 4.8 | — | `{"matematicas":4.2,"ingles":3.1,"programacion":4.8,"etica":3.9}` | Suma 12.1. Mejor: programacion |
| etica 3.9 | — | `{"matematicas":4.2,"ingles":3.1,"programacion":4.8,"etica":3.9}` | Suma 16.0. Mejor: programacion |
| 16 / 4 | — | `{"matematicas":4.2,"ingles":3.1,"programacion":4.8,"etica":3.9}` | Promedio: 4.0. Por reforzar: ingles |

**Caso límite.** Al agregar fisica con 5, el promedio pasa a 4.2 y fisica es la mejor materia.

## 14. Reporte

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| arepas 20 | — | `{"arepas":20,"empanadas":8,"jugos":0,"tintos":40,"pandebonos":5}` | Acumulado 20. Disponible |
| empanadas 8 | — | `{"arepas":20,"empanadas":8,"jugos":0,"tintos":40,"pandebonos":5}` | Acumulado 28. Stock bajo |
| jugos 0 | — | `{"arepas":20,"empanadas":8,"jugos":0,"tintos":40,"pandebonos":5}` | Acumulado 28. Agotado |
| tintos 40 | — | `{"arepas":20,"empanadas":8,"jugos":0,"tintos":40,"pandebonos":5}` | Acumulado 68. Disponible |
| pandebonos 5 | — | `{"arepas":20,"empanadas":8,"jugos":0,"tintos":40,"pandebonos":5}` | Acumulado 73. Stock bajo |
| Resumen | — | `{"arepas":20,"empanadas":8,"jugos":0,"tintos":40,"pandebonos":5}` | 5 productos, 73 unidades. Stock bajo: empanadas (8), pandebonos (5). Agotados: jugos |

**Caso límite.** El stock 0 va únicamente a agotados. El 10 queda fuera del stock bajo.

## 15. Invertir un diccionario

| Paso | Valor anterior | Objeto después | Resultado o decisión |
|---|---|---|---|
| bogota | undefined | `{"BOG":"bogota"}` | BOG |
| medellin | undefined | `{"BOG":"bogota","MDE":"medellin"}` | MDE |
| bucaramanga | undefined | `{"BOG":"bogota","MDE":"medellin","BGA":"bucaramanga"}` | BGA |
| cali | undefined | `{"BOG":"bogota","MDE":"medellin","BGA":"bucaramanga","CLO":"cali"}` | CLO |
| MDE | — | `{"BOG":"bogota","MDE":"medellin","BGA":"bucaramanga","CLO":"cali"}` | MDE: medellin |
| SMR | — | `{"BOG":"bogota","MDE":"medellin","BGA":"bucaramanga","CLO":"cali"}` | No hay ciudad con el código SMR |
| fin → centro | undefined | `{"A":["centro"]}` | Crear A |
| laPlaya | undefined | `{"A":["centro"],"B":["laPlaya"]}` | Crear B |
| pabloVI | ["centro"] | `{"A":["centro","pabloVI"],"B":["laPlaya"]}` | A: centro, pabloVI. B: laPlaya |

**Caso límite.** La segunda aparición de A agrega un barrio y conserva centro.