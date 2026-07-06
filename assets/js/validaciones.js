
// ============================================================================
// 1. VALIDACIÓN FORMULARIO DE PRODUCTOS
// ============================================================================

// 1. Capturamos el formulario COMPLETO buscando su ID en el HTML.
const formProducto = document.getElementById("formProducto");

// 2. Verificamos si la constante 'formProducto' existe en esta página.
// Como este archivo JS se carga en todas las páginas, esto evita errores en la consola 
// si estamos en "categorias.html" y el formulario de productos no existe.
if (formProducto) {
    
    // addEventListener "escucha" un evento. En este caso, el evento "submit" (cuando se presiona Guardar).
    // Cuando eso pasa, ejecuta la 'function(evento)' que contiene todo nuestro código de validación.
    formProducto.addEventListener("submit", function(evento) {
        
        // VITAL: preventDefault() bloquea el comportamiento natural del navegador de enviar el formulario 
        // y recargar la página instantáneamente. Nos da tiempo para hacer nuestras validaciones.
        evento.preventDefault(); 

        // --- EXTRACCIÓN DE VALORES ---
        // .value: Extrae exactamente lo que el usuario escribió en la caja de texto.
        // .trim(): Corta/borra los espacios en blanco al inicio y al final (Ej: "  hola  " pasa a ser "hola").
        let idProducto = document.getElementById("idProducto").value.trim();
        let nombre = document.getElementById("nombreProducto").value.trim();
        let imagen = document.getElementById("imagenProducto").value; // A los archivos (imágenes) no se les hace .trim()
        let descripcion = document.getElementById("descripcionProducto").value.trim();
        let precio = document.getElementById("precioProducto").value.trim();
        let categoria = document.getElementById("categoriaProducto").value;

        // --- EXPRESIONES REGULARES (REGEX) ---
        // Son patrones matemáticos para evaluar texto. 
        // ^ indica el inicio del texto y $ el final.
        // [A-Za-zÁÉÍÓÚáéíóúÑñ\s]+ : Acepta todo el abecedario, mayúsculas, minúsculas, acentos, la ñ y espacios (\s). El + significa "uno o más caracteres".
        let soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
        
        // [A-Z]{3} : Exactamente 3 letras mayúsculas. \d{2} : Exactamente 2 dígitos numéricos (Ej: PRO12).
        let regexCodigo = /^[A-Z]{3}\d{2}$/;
        
        // [\s\S]{1,200} : Acepta CUALQUIER carácter (incluyendo saltos de línea), con un mínimo de 1 y máximo de 200.
        let regexMensaje = /^[\s\S]{1,200}$/;

        // --- VALIDACIONES SECUENCIALES ---
        
        // Validaciones de ID de Producto
        if (idProducto === "") { // Pregunta: ¿El campo quedó vacío?
            alert("El ID del producto es obligatorio\n\nDesarrollado por: Ignacio Morales");
            return; // RETURN: Actúa como un freno de emergencia. Si entra aquí, muestra la alerta y DETIENE todo el código. No sigue leyendo hacia abajo.
        }
        if (!regexCodigo.test(idProducto)) { // El símbolo '!' invierte la lógica: Pregunta "¿Es FALSO que idProducto cumple con el formato?"
            alert("Debe ingresar un formato válido (Ej: 3 letras mayúsculas y 2 números)\n\nDesarrollado por: Ignacio Morales");
            return; 
        }

        // Validaciones de Nombre del Producto
        if (nombre === "") {
            alert("El nombre del producto es obligatorio\n\nDesarrollado por: Ignacio Morales");
            return;
        }
        if (!soloLetras.test(nombre)) {
            alert("Debe ingresar solo letras en el nombre\n\nDesarrollado por: Ignacio Morales");
            return;
        }
        if (nombre.length > 20) { // .length cuenta cuántas letras tiene la palabra.
            alert("Su nombre no debe superar los 20 caracteres\n\nDesarrollado por: Ignacio Morales");
            return;
            
        }

        // Validación de Imagen
        if (imagen === "") {
            alert("Debe seleccionar una imagen para el producto\n\nDesarrollado por: Ignacio Morales");
            return;
        }

        // Validación de Descripción
        if (descripcion === "") {
            alert("La descripción es obligatoria\n\nDesarrollado por: Ignacio Morales");
            return;
        }
        if (!regexMensaje.test(descripcion)) {
            alert("La descripción no debe superar los 200 caracteres\n\nDesarrollado por: Ignacio Morales");
            return;
        }

        // Validación de Precio
        if (precio === "") {
            alert("El precio del producto es obligatorio\n\nDesarrollado por: Ignacio Morales");
            return;
        }

        // Validación de Categoría (Select Box)
        // Al dejar la opción por defecto en value="" en el HTML, si el usuario no elige nada, valdrá "".
        if (categoria === "") {
            alert("Debe seleccionar una categoría\n\nDesarrollado por: Ignacio Morales");
            return;
        }

        // --- ÉXITO ---
        // Si el programa logró llegar hasta esta línea, significa que NUNCA entró a ningún 'if' 
        // y por lo tanto nunca se chocó con ningún 'return'. ¡Todo está perfecto!
        alert("¡Formulario de productos validado correctamente!\n\nDesarrollado por: Ignacio Morales");

        // .reset() es una función nativa que limpia todas las cajas de texto dejándolas como nuevas.
        formProducto.reset();
    });
}

// ============================================================================
// 2. VALIDACIÓN FORMULARIO DE CATEGORÍAS
// ============================================================================
const formCategoria = document.getElementById("formCategoria");

if (formCategoria) {
    formCategoria.addEventListener("submit", function(evento) {
        
        evento.preventDefault();

        let idCategoria = document.getElementById("idCategoria").value.trim();
        let nombreCategoria = document.getElementById("nombreCategoria").value.trim();

        // Reutilizamos las mismas expresiones regulares
        let soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
        let regexCodigo = /^[A-Z]{3}\d{2}$/;

        // Validaciones ID de Categoría
        if (idCategoria === "") {
            alert("El ID de la categoría es obligatorio\n\nDesarrollado por: Ignacio Morales");
            return;
        }
        if (!regexCodigo.test(idCategoria)) {
            alert("Debe ingresar un formato válido (Ej: CAT01)\n\nDesarrollado por: Ignacio Morales");
            return;
        }

        // Validaciones Nombre de Categoría
        if (nombreCategoria === "") {
            alert("El nombre de la categoría es obligatorio\n\nDesarrollado por: Ignacio Morales");
            return;
        }
        if (!soloLetras.test(nombreCategoria)) {
            alert("Debe ingresar solo letras en el nombre de la categoría\n\nDesarrollado por: Ignacio Morales");
            return;
        }
        if (nombreCategoria.length > 20) {
            alert("Su nombre no debe superar los 20 caracteres\n\nDesarrollado por: Ignacio Morales");
            return;
        }

        alert("¡Formulario de categorías validado correctamente!\n\nDesarrollado por: Ignacio Morales");

        // Reseteamos el formulario de categorías al finalizar
        formCategoria.reset();
    });
}