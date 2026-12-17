function leerTexto(mensaje) {
    let texto = prompt(mensaje)
    while (texto !== null && texto.trim() === "") texto = prompt(mensaje)
    if (texto === null) throw new Error("Cancelado")
    return texto.trim()
}

function leerNumero(mensaje, minimo = 0, maximo = Infinity, entero = true) {
    while (true) {
        let n = Number(leerTexto(mensaje).replace(",", "."))
        if (Number.isFinite(n) && n >= minimo && n <= maximo && (!entero || Number.isInteger(n))) return n
    }
}

function leerRespuesta(mensaje) {
    let respuesta = leerTexto(mensaje + " (si/no)").toLowerCase()
    while (!["sí", "si", "no"].includes(respuesta)) {
        respuesta = leerTexto("Escribe sí o no").toLowerCase()
    }
    return respuesta !== "no"
}

function mostrarLinea(texto) {
    console.log(texto)
}

function unirConComas(lista) {
    return lista.join(", ")
}

function leerAprendiz() {
    let aprendiz = {
        nombre: leerTexto("Nombre"),
        edad: leerNumero("Edad"),
        ficha: leerTexto("Número de ficha"),
        programa: leerTexto("Programa")
    }
    aprendiz.mayorDeEdad = aprendiz.edad >= 18
    return aprendiz
}

function mostrarFicha(aprendiz) {
    console.log("--- Ficha del aprendiz ---")
    console.log("Nombre: " + aprendiz.nombre)
    console.log("Edad: " + aprendiz.edad + " años")
    console.log("Ficha: " + aprendiz.ficha)
    console.log("Programa: " + aprendiz.programa)
    console.log("Mayor de edad: " + (aprendiz.mayorDeEdad ? "sí" : "no"))
}

function ejercicio1() {
    mostrarFicha(leerAprendiz())
}

function existeClave(objeto, clave) {
    return Object.hasOwn(objeto, clave)
}

// cliente.clave busca literalmente "clave". cliente[clave] usa el dato escrito por el usuario.
function actualizarDato(objeto, clave, valor) {
    if (existeClave(objeto, clave)) objeto[clave] = valor
}

function mostrarCliente(cliente) {
    console.log("Perfil final:")
    console.log("Nombre: " + cliente.nombre)
    console.log("Teléfono: " + cliente.telefono)
    console.log("Barrio: " + cliente.barrio)
    console.log("Ciudad: " + cliente.ciudad)
}

function ejercicio2() {
    let cliente = { nombre: "Jorge Díaz", telefono: "3001234567", barrio: "La Playa", ciudad: "San Gil" }
    let clave = leerTexto("¿Qué dato quieres cambiar? (fin para salir)").toLowerCase()
    while (clave !== "fin") {
        if (existeClave(cliente, clave)) {
            let valor = leerTexto("Nuevo valor")
            actualizarDato(cliente, clave, valor)
            mostrarLinea("Actualizado: " + clave + " = " + valor)
        } else {
            mostrarLinea("El dato " + clave + " no existe")
        }
        clave = leerTexto("Dato a cambiar o fin").toLowerCase()
    }
    mostrarCliente(cliente)
}

function aplicarDescuento(producto, porcentaje) {
    return {
        nombre: producto.nombre,
        precio: producto.precio - producto.precio * porcentaje / 100,
        stock: producto.stock,
        precioAnterior: producto.precio
    }
}

function mostrarProducto(producto) {
    let oferta = existeClave(producto, "precioAnterior")
    let texto = oferta ? "En oferta: " : "Original: "
    texto += producto.nombre + " - $" + producto.precio
    if (oferta) texto += " (antes $" + producto.precioAnterior + ")"
    console.log(texto + " - " + producto.stock + " unidades")
}

function ejercicio3() {
    let producto = { nombre: "Morral", precio: 85000, stock: 12 }
    let oferta = aplicarDescuento(producto, leerNumero("Porcentaje de descuento", 0, 100, false))
    mostrarProducto(producto)
    mostrarProducto(oferta)
}

function crearReserva(cliente, adultos) {
    return { cliente, adultos, actividad: "Rafting río Fonce", seguro: true }
}

function calcularTotal(reserva) {
    let menores = reserva.menores || 0
    let total = reserva.adultos * 70000 + menores * 50000
    if (reserva.seguro) total += (reserva.adultos + menores) * 8000
    return total
}

function mostrarReserva(reserva) {
    console.log("--- Reserva ---")
    console.log("Cliente: " + reserva.cliente)
    console.log("Actividad: " + reserva.actividad)
    console.log("Adultos: " + reserva.adultos)
    if (reserva.menores) console.log("Menores: " + reserva.menores)
    console.log("Seguro: " + (reserva.seguro ? "incluido" : "no incluido"))
    console.log("Total: $" + calcularTotal(reserva))
}

function ejercicio4() {
    let reserva = crearReserva(leerTexto("Cliente"), leerNumero("Adultos", 1))
    if (leerRespuesta("¿Van menores de edad?")) reserva.menores = leerNumero("¿Cuántos menores?", 1)
    if (leerRespuesta("¿Rechaza el seguro?")) delete reserva.seguro
    mostrarReserva(reserva)
}

function contarClaves(objeto) {
    let cantidad = 0
    for (let clave in objeto) cantidad++
    return cantidad
}

function calcularPromedioObjeto(objeto) {
    let suma = 0
    for (let clave in objeto) suma += objeto[clave]
    return suma / (contarClaves(objeto) || 1)
}

function buscarClaveMayor(objeto) {
    let mejor
    for (let clave in objeto) {
        if (mejor === undefined || objeto[clave] > objeto[mejor]) mejor = clave
    }
    return mejor
}

function filtrarClavesMenores(objeto, limite) {
    let claves = []
    for (let clave in objeto) {
        if (objeto[clave] < limite) claves.push(clave)
    }
    return claves
}

function mostrarResumen(promedio, mejor, refuerzos) {
    console.log("Promedio: " + promedio.toFixed(1))
    console.log("Mejor materia: " + (mejor || "ninguna"))
    console.log("Por reforzar: " + (unirConComas(refuerzos) || "ninguna"))
}

function mostrarPares(objeto) {
    for (let clave in objeto) console.log(clave + ": " + objeto[clave])
}

function ejercicio5() {
    let notas = { matematicas: 4.2, ingles: 3.1, programacion: 4.8, etica: 3.9 }
    mostrarPares(notas)
    mostrarResumen(calcularPromedioObjeto(notas), buscarClaveMayor(notas), filtrarClavesMenores(notas, 3.5))
}

// El término es la clave del objeto, por eso se consulta directamente sin recorrer una lista.
function buscarDefinicion(glosario, termino) {
    if (existeClave(glosario, termino)) return glosario[termino]
}

function ejercicio6() {
    let glosario = {
        __proto__: null,
        api: "Conjunto de reglas para que dos programas se comuniquen.",
        servidor: "Programa que recibe peticiones y devuelve respuestas.",
        ruta: "Dirección a la que llega una petición, como /productos.",
        middleware: "Función que se ejecuta entre la petición y la respuesta.",
        endpoint: "Combinación de un método HTTP y una ruta."
    }
    let termino = leerTexto("Término o fin").toLowerCase()
    while (termino !== "fin") {
        let definicion = buscarDefinicion(glosario, termino)
        if (definicion !== undefined) {
            mostrarLinea(termino + ": " + definicion)
        } else {
            mostrarLinea('"' + termino + '" no está en el glosario')
            if (leerRespuesta("¿Quieres agregarlo?")) {
                glosario[termino] = leerTexto("Definición")
                mostrarLinea("Agregado")
            }
        }
        termino = leerTexto("Término o fin").toLowerCase()
    }
    mostrarLinea("El glosario tiene " + contarClaves(glosario) + " términos")
}

function contarPalabras(frase, orden = []) {
    let contador = Object.create(null)
    let palabras = frase.toLowerCase().split(" ")
    for (let palabra of palabras) {
        if (palabra === "") continue
        if (!existeClave(contador, palabra)) {
            contador[palabra] = 0
            orden.push(palabra)
        }
        contador[palabra]++
    }
    return contador
}

function ejercicio7() {
    let orden = []
    let contador = contarPalabras(leerTexto("Frase"), orden)
    let mayor = orden[0]
    for (let palabra of orden) {
        mostrarLinea(palabra + ": " + contador[palabra])
        if (contador[palabra] > contador[mayor]) mayor = palabra
    }
    mostrarLinea("Palabras distintas: " + contarClaves(contador))
    mostrarLinea("Más repetida: " + mayor + " (" + contador[mayor] + (contador[mayor] === 1 ? " vez)" : " veces)"))
}

function vender(inventario, producto, cantidad) {
    if (!existeClave(inventario, producto)) return "No vendemos " + producto
    if (cantidad > inventario[producto]) return "Solo quedan " + inventario[producto] + " " + producto
    inventario[producto] -= cantidad
    return "Vendidas " + cantidad + " " + producto + ". Quedan " + inventario[producto]
}

function obtenerAgotados(inventario) {
    let agotados = []
    for (let producto in inventario) {
        if (inventario[producto] === 0) agotados.push(producto)
    }
    return agotados
}

function ejercicio8() {
    let inventario = { arepas: 20, empanadas: 35, jugos: 15, tintos: 40 }
    let producto = leerTexto("Producto o fin").toLowerCase()
    while (producto !== "fin") {
        let cantidad = existeClave(inventario, producto) ? leerNumero("Cantidad", 1) : 0
        mostrarLinea(vender(inventario, producto, cantidad))
        producto = leerTexto("Producto o fin").toLowerCase()
    }
    mostrarLinea("Inventario final:")
    mostrarPares(inventario)
    mostrarLinea("Agotados: " + (unirConComas(obtenerAgotados(inventario)) || "ninguno"))
}

function obtenerCiudad(cliente) {
    return cliente.direccion && cliente.direccion.ciudad || "sin dirección"
}

function cambiarDireccion(cliente, calle, barrio) {
    cliente.direccion.calle = calle
    cliente.direccion.barrio = barrio
}

function mostrarFichaCliente(cliente) {
    console.log(cliente.nombre)
    console.log("Teléfonos: " + unirConComas(cliente.telefonos))
    let direccion = cliente.direccion
    let inicio = direccion ? direccion.calle + ", " + direccion.barrio + ", " : ""
    console.log("Dirección: " + inicio + obtenerCiudad(cliente))
}

function ejercicio9() {
    let cliente = {
        nombre: "Laura Gómez",
        telefonos: ["3104567890", "6077241234"],
        direccion: { calle: "Calle 12 # 9-45", barrio: "Centro", ciudad: "San Gil" }
    }
    let clienteNuevo = { nombre: "Pedro Ruiz", telefonos: [] }
    mostrarLinea("--- Antes ---")
    mostrarFichaCliente(cliente)
    cliente.telefonos.push(leerTexto("Nuevo teléfono"))
    let barrio = leerTexto("Nuevo barrio")
    cambiarDireccion(cliente, leerTexto("Nueva calle"), barrio)
    mostrarLinea("--- Después ---")
    mostrarFichaCliente(cliente)
    mostrarLinea("Ciudad de " + clienteNuevo.nombre + ": " + obtenerCiudad(clienteNuevo))
}

function clonarEntrega(entrega) {
    return { barrio: entrega.barrio, hora: entrega.hora }
}

function clonarPedido(pedido) {
    return { cliente: pedido.cliente, total: pedido.total, entrega: clonarEntrega(pedido.entrega) }
}

function ejercicio10() {
    // Predicción: 45000 Ana La Playa. copia1 comparte todo el pedido y copia2 solo comparte la entrega.
    let pedido = { cliente: "Ana", total: 30000, entrega: { barrio: "Centro", hora: "7:00 pm" } }
    let copia1 = pedido
    copia1.total = 45000
    let copia2 = { cliente: pedido.cliente, total: pedido.total, entrega: pedido.entrega }
    copia2.cliente = "Luis"
    copia2.entrega.barrio = "La Playa"
    console.log(pedido.total, pedido.cliente, pedido.entrega.barrio)

    let original = { cliente: "Ana", total: 30000, entrega: { barrio: "Centro", hora: "7:00 pm" } }
    let copia = clonarPedido(original)
    copia.entrega.barrio = "La Playa"
    mostrarLinea("Barrio del original: " + original.entrega.barrio)
    mostrarLinea("Barrio de la copia: " + copia.entrega.barrio)
}

function agregarItem(items, producto, cantidad) {
    if (!existeClave(items, producto)) items[producto] = 0
    items[producto] += cantidad
}

function calcularSubtotal(items, precios) {
    let subtotal = 0
    for (let producto in items) subtotal += items[producto] * precios[producto]
    return subtotal
}

function calcularDomicilio(subtotal) {
    return subtotal < 20000 ? 3000 : 0
}

function mostrarDetalle(items, precios) {
    console.log("Detalle:")
    for (let producto in items) {
        console.log(producto + " x" + items[producto] + " = $" + items[producto] * precios[producto])
    }
    let subtotal = calcularSubtotal(items, precios)
    let domicilio = calcularDomicilio(subtotal)
    console.log("Subtotal: $" + subtotal)
    console.log("Domicilio: $" + domicilio)
    console.log("Total: $" + (subtotal + domicilio))
}

function ejercicio11() {
    let precios = { arepa: 3500, empanada: 2500, jugo: 4000, tinto: 1500 }
    let items = {}
    let producto = leerTexto("Producto o fin").toLowerCase()
    while (producto !== "fin") {
        if (existeClave(precios, producto)) {
            agregarItem(items, producto, leerNumero("Cantidad", 1))
        } else {
            mostrarLinea(producto + " no está en el menú")
        }
        producto = leerTexto("Producto o fin").toLowerCase()
    }
    if (contarClaves(items)) mostrarDetalle(items, precios)
    else mostrarLinea("Pedido vacío. Total: $0")
}

function sonIguales(a, b) {
    if (contarClaves(a) !== contarClaves(b)) return false
    for (let clave in a) {
        if (!existeClave(b, clave) || a[clave] !== b[clave]) return false
    }
    return true
}

function ejercicio12() {
    let a = { nombre: "Morral", precio: 85000 }
    let b = { nombre: "Morral", precio: 85000 }
    // Da false porque === compara las referencias y aquí se crearon dos objetos distintos.
    console.log(a === b)
    mostrarLinea("Caso 1, iguales: " + sonIguales(a, b))
    mostrarLinea("Caso 2, distinto precio: " + sonIguales(a, { nombre: "Morral", precio: 80000 }))
    mostrarLinea("Caso 3, a tiene menos claves que b: " + sonIguales(a, { nombre: "Morral", precio: 85000, stock: 12 }))
    mostrarLinea("Caso 4, mismas claves en otro orden: " + sonIguales(a, { precio: 85000, nombre: "Morral" }))
}

// Ya no hace falta contarClaves porque el array que retorna Object.values tiene length.
function calcularPromedioNuevo(objeto) {
    let valores = Object.values(objeto)
    return valores.reduce((suma, valor) => suma + valor, 0) / (valores.length || 1)
}

function buscarMejorMateria(objeto) {
    let claves = Object.keys(objeto)
    return claves.reduce((mejor, clave) => objeto[clave] > objeto[mejor] ? clave : mejor, claves[0])
}

function filtrarMaterias(objeto, limite) {
    return Object.keys(objeto).filter(clave => objeto[clave] < limite)
}

function ejercicio13() {
    let notas = { matematicas: 4.2, ingles: 3.1, programacion: 4.8, etica: 3.9 }
    Object.keys(notas).forEach(materia => mostrarLinea(materia + ": " + notas[materia]))
    mostrarResumen(calcularPromedioNuevo(notas), buscarMejorMateria(notas), filtrarMaterias(notas, 3.5))
}

function contarUnidades(inventario) {
    return Object.values(inventario).reduce((total, cantidad) => total + cantidad, 0)
}

function obtenerStockBajo(inventario) {
    return Object.entries(inventario).filter(par => par[1] > 0 && par[1] < 10)
}

function formatearPares(pares) {
    return unirConComas(pares.map(par => par[0] + " (" + par[1] + ")"))
}

function ejercicio14() {
    let inventario = { arepas: 20, empanadas: 8, jugos: 0, tintos: 40, pandebonos: 5 }
    let agotados = Object.entries(inventario).filter(par => par[1] === 0).map(par => par[0])
    mostrarLinea("Productos: " + Object.keys(inventario).length)
    mostrarLinea("Unidades en total: " + contarUnidades(inventario))
    mostrarLinea("Stock bajo: " + formatearPares(obtenerStockBajo(inventario)))
    mostrarLinea("Agotados: " + unirConComas(agotados))
}

function invertir(objeto) {
    let invertido = Object.create(null)
    for (let par of Object.entries(objeto)) invertido[par[1]] = par[0]
    return invertido
}

function invertirAgrupando(objeto) {
    let grupos = Object.create(null)
    for (let [barrio, zona] of Object.entries(objeto)) {
        if (!existeClave(grupos, zona)) grupos[zona] = []
        grupos[zona].push(barrio)
    }
    return grupos
}

function ejercicio15() {
    let codigos = { bogota: "BOG", medellin: "MDE", bucaramanga: "BGA", cali: "CLO" }
    let ciudades = invertir(codigos)
    let codigo = leerTexto("Código o fin").toUpperCase()
    while (codigo !== "FIN") {
        if (existeClave(ciudades, codigo)) mostrarLinea(codigo + ": " + ciudades[codigo])
        else mostrarLinea("No hay ciudad con el código " + codigo)
        codigo = leerTexto("Código o fin").toUpperCase()
    }
    let zonas = { centro: "A", laPlaya: "B", pabloVI: "A" }
    let grupos = invertirAgrupando(zonas)
    mostrarLinea("Zonas agrupadas:")
    for (let [zona, barrios] of Object.entries(grupos)) mostrarLinea(zona + ": " + unirConComas(barrios))
}