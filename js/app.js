// Esperamos a que todo el HTML cargue correctamente
document.addEventListener('DOMContentLoaded', () => {

    // 1. EFECTO DE CABECERA (Header) AL HACER SCROLL
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                // Le damos una sombra suave al bajar
                header.style.boxShadow = '0px 4px 15px rgba(0, 0, 0, 0.08)';
            } else {
                // Quitamos la sombra si estamos arriba del todo
                header.style.boxShadow = 'none';
            }
        });
    }

    // 2. SIMULACIÓN DE ENVÍO DE FORMULARIO (Para la demo con clientes)
    const form = document.querySelector('.formulario');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita que la página se recargue

            const btn = form.querySelector('button');
            const textoOriginal = btn.textContent;
            
            // Cambiamos el estado del botón a "Cargando"
            btn.textContent = 'Procesando cita...';
            btn.style.backgroundColor = '#475569'; // Color gris
            btn.style.cursor = 'wait';

            // Simulamos que tarda 1.5 segundos en enviar
            setTimeout(() => {
                // Estado de éxito
                btn.textContent = '¡Solicitud Enviada!';
                btn.style.backgroundColor = '#10b981'; // Verde de éxito
                btn.style.cursor = 'pointer';
                form.reset(); // Vaciamos los campos
                
                // Volvemos a la normalidad después de 3 segundos
                setTimeout(() => {
                    btn.textContent = textoOriginal;
                    btn.style.backgroundColor = '#0ea5e9'; // Azul original
                }, 3000);
            }, 1500);
        });
    }
});