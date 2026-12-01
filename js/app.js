import { valida } from "./validaciones.js";

const inputs = document.querySelectorAll("input");
console.log(inputs)
inputs.forEach((input) => {
  input.addEventListener("blur", (input) => {
    valida(input.target);
  });
});
// ... resto de tu código ...

// ... (Asegúrate de que tu función 'valida' esté definida arriba de este bloque) ...

const form = document.querySelector('.main-contact-form');
let isSubmitting = false; // Variable para control de Rate Limit

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Evitamos que la página se recargue

        // --- PROTECCIÓN: Rate Limit ---
        // Si ya se está procesando un envío, ignoramos el clic.
        if (isSubmitting) return;

        // --- PROTECCIÓN: Honeypot ---
        // El campo 'website_url' está oculto en el HTML. 
        // Si un bot lo llena, cancelamos el envío.
        const honeypot = document.getElementById('honeypot_field')?.value;
        if (honeypot !== undefined && honeypot !== "") {
            console.warn("Bot detectado");
            return;
        }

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
        
        // Bloqueamos el envío y damos feedback visual
        isSubmitting = true;
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.innerText = "Enviando...";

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
                // Éxito
                alert("¡Gracias! Tu mensaje ha sido enviado con éxito.");
                form.reset(); // Limpia el formulario
            } else {
                alert("Hubo un problema al enviar el mensaje. Inténtalo de nuevo.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("No se pudo conectar con el servidor.");
        } finally {
            // Liberamos el botón y restauramos el texto independientemente de si falló o tuvo éxito
            isSubmitting = false;
            if (submitBtn) submitBtn.innerText = "Enviar";
        }
    });
}