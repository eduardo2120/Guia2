const form = document.getElementById('formSuscripcion');

form.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const email = form.correo.value.trim();
    const edad = parseInt(form.edad.value);

    const mensajeError = document.getElementById('mensajeError');
    mensajeError.textContent = '';

    let error = '';
    if (!email) {
        error = 'El email no puede estar vacío.';
    } else if (edad <= 18) {
        error = 'La edad debe ser mayor a 18.';
    }

    if (error) {
        mensajeError.textContent = error;
    } else {
        alert('Suscripción exitosa!');
        form.reset(); 
    }
});