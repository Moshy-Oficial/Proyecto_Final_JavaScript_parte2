// ================================================
// PROYECTO FINAL - GESTIÓN DE INVENTARIO
// Autor: Moshy
// Fecha: Abril 2026
// ================================================

const productos = [
    { id: 1, nombre: "Celular Samsung", categoria: "Telefonía", precio: 1250000, stock: 18, ventas: 25 },
    { id: 2, nombre: "Laptop HP", categoria: "Computación", precio: 2850000, stock: 12, ventas: 15 },
    { id: 3, nombre: "Audífonos Sony", categoria: "Accesorios", precio: 45000, stock: 0, ventas: 42 },
    { id: 4, nombre: "Tablet Lenovo", categoria: "Computación", precio: 750000, stock: 25, ventas: 20 },
    { id: 5, nombre: "Mouse Logitech", categoria: "Accesorios", precio: 32000, stock: 8, ventas: 35 },
    { id: 6, nombre: "Teclado Mecánico", categoria: "Accesorios", precio: 85000, stock: 0, ventas: 18 }
];

// 1. Mostrar todos los productos
console.log("=== TODOS LOS PRODUCTOS ===");
console.table(productos);

// 2. Productos con stock bajo (≤ 15)
const stockBajo = productos.filter(p => p.stock <= 15);
console.log("\n=== PRODUCTOS CON STOCK BAJO ===");
console.table(stockBajo);

// 3. Productos agotados
const agotados = productos.filter(p => p.stock === 0);
console.log("\n=== PRODUCTOS AGOTADOS ===");
console.table(agotados);

// 4. Lista solo nombres y precios
const listaNombresPrecios = productos.map(p => ({
    nombre: p.nombre,
    precio: p.precio
}));
console.log("\n=== LISTA DE NOMBRES Y PRECIOS ===");
console.table(listaNombresPrecios);

// 5. Valor total del inventario
const valorInventario = productos.reduce((total, p) => total + (p.stock * p.precio), 0);
console.log(`\nValor total del inventario: $${valorInventario.toLocaleString()}`);

// 6. Total de ventas
const totalVentas = productos.reduce((total, p) => total + p.ventas, 0);
console.log(`Total de unidades vendidas: ${totalVentas}`);

// 7. Ordenar por precio (menor a mayor)
const ordenadosPorPrecio = [...productos].sort((a, b) => a.precio - b.precio);
console.log("\n=== PRODUCTOS ORDENADOS POR PRECIO ===");
console.table(ordenadosPorPrecio);

// 8. Buscar un producto específico
const productoBuscado = productos.find(p => p.nombre === "Laptop HP");
console.log("\n=== PRODUCTO BUSCADO ===");
if (productoBuscado) console.table(productoBuscado);

// 9. Verificar con some() y every()
const hayAgotados = productos.some(p => p.stock === 0);
const todoConStock = productos.every(p => p.stock > 0);

console.log("\n=== REPORTE DE INVENTARIO ===");
console.log(`¿Hay productos agotados? → ${hayAgotados ? "Sí" : "No"}`);
console.log(`¿Todos tienen stock? → ${todoConStock ? "Sí" : "No"}`);

// 10. Clasificar por precio con switch
function clasificarPorPrecio(precio) {
    switch (true) {
        case (precio < 50000):   return "Económico";
        case (precio < 500000):  return "Medio";
        case (precio < 1500000): return "Alto";
        default:                 return "Premium";
    }
}

console.log("\n=== CLASIFICACIÓN POR RANGO DE PRECIO ===");
productos.forEach(p => {
    console.log(`${p.nombre}: ${clasificarPorPrecio(p.precio)}`);
});

// 11. Menú interactivo
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function mostrarMenu() {
    console.log("\n" + "=".repeat(40));
    console.log("          MENÚ DE INVENTARIO");
    console.log("=".repeat(40));
    console.log("1. Ver todos los productos");
    console.log("2. Ver productos con stock bajo");
    console.log("3. Ver productos agotados");
    console.log("4. Ver total de ventas");
    console.log("5. Salir");
    console.log("=".repeat(40));

    rl.question("Seleccione una opción: ", (opcion) => {
        switch (opcion) {
            case "1": console.table(productos); break;
            case "2": console.table(stockBajo); break;
            case "3": console.table(agotados); break;
            case "4": console.log(`Total de unidades vendidas: ${totalVentas}`); break;
            case "5":
                console.log("¡Gracias por usar el sistema!");
                rl.close();
                return;
            default: console.log("Opción inválida.");
        }
        mostrarMenu();
    });
}

// Iniciar programa
mostrarMenu();