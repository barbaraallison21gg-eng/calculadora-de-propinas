// 1. Definición de la Función:
/**
 * Función para calcular la propina basada en el monto de la cuenta y el porcentaje de propina.
 * @param {number} montoCuenta - El monto total de la cuenta.
 * @param {number} porcentajePropina - El porcentaje de propina (Ej: 15).
 * @returns {number} El monto calculado de la propina.
 */
function calcularPropina(montoCuenta, porcentajePropina) {
    // Convertimos el porcentaje a un factor decimal (Ej: 15 -> 0.15)
    const factor = porcentajePropina / 100;
    
    // Calculamos el monto de la propina.
    const montoPropina = montoCuenta * factor;
    
    // La función retorna únicamente el valor de la propina.
    return montoPropina;
}

// 2. Captura de Datos del Usuario:

// Solicitamos el monto de la cuenta (como string inicialmente)
let montoCuentaString = prompt("Ingrese el monto total de la cuenta (Ej: 50.50):");

// Solicitamos el porcentaje de propina (como string inicialmente)
let porcentajePropinaString = prompt("Ingrese el porcentaje de propina que desea dejar (Ej: 15):");

// Conversión de Tipos: Es crucial convertir los strings a números usando parseFloat().
// Estos son los valores que se usarán en los cálculos.
const montoCuenta = parseFloat(montoCuentaString);
const porcentajePropina = parseFloat(porcentajePropinaString);

// Opcional: Función de ayuda para formatear la salida en consola a dos decimales
const formatoMoneda = (numero) => numero.toFixed(2);

// Validación simple para asegurar que las entradas son números válidos
if (isNaN(montoCuenta) || isNaN(porcentajePropina) || montoCuenta <= 0) {
    console.log("❌ Error: Por favor, ingrese valores numéricos válidos. El monto de la cuenta debe ser mayor que cero.");
} else {
    // 3. Invocación y Almacenamiento:
    // Llamamos a la función con los argumentos del usuario y guardamos el resultado.
    const montoPropina = calcularPropina(montoCuenta, porcentajePropina);

    // 4. Presentación de Resultados:
    // Calculamos el monto total a pagar
    const totalPagar = montoCuenta + montoPropina;

    console.log("---------------------------------------");
    console.log("🧮 --- Resumen de la Cuenta --- 🧮");
    console.log("---------------------------------------");
    console.log(`Monto de la cuenta:    $${formatoMoneda(montoCuenta)}`);
    console.log(`Porcentaje de propina: ${porcentajePropina}%`);
    console.log(`Propina calculada:     $${formatoMoneda(montoPropina)}`);
    console.log("---------------------------------------");
    console.log(`Total a pagar:         $${formatoMoneda(totalPagar)}`);
    console.log("---------------------------------------");
}