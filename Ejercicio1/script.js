let biblioteca = [];

function agregarLibro(titulo, genero) {
    let libro = { titulo: titulo, genero: genero };
    biblioteca.push(libro);
}

function contarFiccion() {
    let count = biblioteca.filter(libro => libro.genero === "Ficción").length;
    document.getElementById("contadorFiccion").textContent = count;
}

document.getElementById("btnAgregar").addEventListener("click", function() {
    let titulo = document.getElementById("titulo").value;
    let genero = document.getElementById("genero").value;
    if (titulo && genero) {
        agregarLibro(titulo, genero);
        contarFiccion();

        document.getElementById("titulo").value = "";
        document.getElementById("genero").value = "";
    }
});