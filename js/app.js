import { valida } from "./validaciones.js";

const inputs = document.querySelectorAll("input");
console.log(inputs)
inputs.forEach((input) => {
  input.addEventListener("blur", (input) => {
    valida(input.target);
  });
});
// ... resto de tu código ...

// ... (tus validaciones existentes) ...

const form = document.querySelector('.main-contact-form');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Evitamos que la página se recargue

        // 1. Validar todos los campos
        const inputs = form.querySelectorAll("input, textarea, select");
        let isValid = true;
        inputs.forEach((input) => {
            if (valida(input) === false) {
                isValid = false;
            }
        });

        if (!isValid) {
            alert("Por favor, revisa los campos marcados como obligatorios.");
            return;
        }

        // 2. Preparar los datos para enviar
        const formData = new FormData(form);

        try {
            // 3. Enviar a Formspree usando fetch
            const response = await fetch("https://formspree.io/f/xkjrdowv", {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                // --- AQUÍ ES DONDE PERSONALIZAS EL ÉXITO ---
                alert("¡Gracias! Tu mensaje ha sido enviado con éxito.");
                form.reset(); // Limpia el formulario
            } else {
                alert("Hubo un problema al enviar el mensaje. Inténtalo de nuevo.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("No se pudo conectar con el servidor.");
        }
    });
}