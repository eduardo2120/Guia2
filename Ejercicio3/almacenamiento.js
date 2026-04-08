
window.onload = function() {
    const nombreGuardado = localStorage.getItem('nombre');
    if (nombreGuardado) {
        document.getElementById('saludo').textContent = `Hola, ${nombreGuardado}`;
    }
};


document.getElementById('btnGuardar').addEventListener('click', function() {
    const nombre = document.getElementById('inputNombre').value.trim();
    if (nombre) {
        localStorage.setItem('nombre', nombre);
        document.getElementById('saludo').textContent = `Hola, ${nombre}`;

        document.getElementById('inputNombre').value = '';
    }
});