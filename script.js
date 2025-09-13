// Espera a que todo el contenido de la página se cargue
document.addEventListener('DOMContentLoaded', () => {

    // Obtener el botón por su ID
    const whatsappButton = document.getElementById('whatsappButton');

    // IMPORTANTE: Reemplaza esta URL con el enlace de invitación de tu grupo de WhatsApp
    const whatsappGroupUrl = 'https://chat.whatsapp.com/ED49P4HS00ALYFLZdCwiwx';

    // Añadir un evento 'click' al botón
    whatsappButton.addEventListener('click', () => {
        // Redirigir al usuario a la URL de WhatsApp cuando haga clic
        window.location.href = whatsappGroupUrl;
    });

});