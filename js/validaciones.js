export function valida(input) {
    // 1. Obtener el valor y el contenedor
    const value = input.value.trim();
    const container = input.parentElement;

    // 2. Limpiar cualquier mensaje de error previo en el contenedor
    const oldError = container.querySelector('.error-message');
    if (oldError) {
        oldError.remove();
    }
    container.style.borderLeft = "none";

    let errorMessage = "";

    // 3. Lógica de validación (ajusta los IDs según tus inputs)
    if (input.id === "name") {
        if (value.length < 3) {
            errorMessage = "El nombre es demasiado corto.";
        }
    } 
    
    else if (input.id === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            errorMessage = "Introduce un correo electrónico válido.";
        }
    } 
    
    else if (input.id === "message") {
        if (value.length < 10) {
            errorMessage = "El mensaje debe tener al menos 10 caracteres.";
        }
    }

    // 4. Mostrar el error si existe
    if (errorMessage) {
        // Aplicamos el estilo visual al contenedor
        container.style.borderLeft = "4px solid #d63031";

        // Creamos el elemento del mensaje
        const errorSpan = document.createElement('span');
        errorSpan.className = 'error-message';
        errorSpan.textContent = errorMessage;
        
        // Estilo directo para asegurar que se vea
        errorSpan.style.color = "#d63031";
        errorSpan.style.fontSize = "0.8rem";
        errorSpan.style.display = "block";
        errorSpan.style.marginTop = "5px";

        container.appendChild(errorSpan);
    }

    return errorMessage === "";
}