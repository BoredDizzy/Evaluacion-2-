document.getElementById('btnCalcular').addEventListener('click', function() {
    const errorContainer = document.getElementById('error-container');
    const resultadoArea = document.getElementById('resultado');
    
    // Limpiar estados previos
    errorContainer.style.display = 'none';
    errorContainer.innerHTML = '';
    resultadoArea.style.display = 'none';

    let errores = [];

    // 1. Captura de datos básicos
    const nombre = document.getElementById('nombre').value.trim();
    const cargo = document.getElementById('cargo').value.trim();

    if (!nombre) errores.push("El nombre del colaborador es obligatorio.");
    if (!cargo) errores.push("El cargo del colaborador es obligatorio.");

    // 2. Captura y validación de criterios
    let sumaPesos = 0;
    let notaFinal = 0;

    for (let i = 1; i <= 5; i++) {
        let pts = parseFloat(document.getElementById(`pts${i}`).value);
        let peso = parseFloat(document.getElementById(`peso${i}`).value);

        // Validar puntaje (1-10)
        if (isNaN(pts) || pts < 1 || pts > 10) {
            errores.push(`El puntaje del criterio ${i} debe estar entre 1 y 10.`);
        }

        // Validar peso (0-100)
        if (isNaN(peso) || peso < 0 || peso > 100) {
            errores.push(`El peso del criterio ${i} debe estar entre 0 y 100.`);
        } else {
            sumaPesos += peso;
        }

        // Acumular nota ponderada (si los valores son válidos hasta ahora)
        if (!isNaN(pts) && !isNaN(peso)) {
            notaFinal += (pts * peso) / 100;
        }
    }

    // 3. Validación de suma de pesos (exactamente 100)
    if (errores.length === 0 && sumaPesos !== 100) {
        errores.push(`Los pesos deben sumar 100% (actual: ${sumaPesos}%).`);
    }

    // 4. Mostrar errores o procesar resultado
    if (errores.length > 0) {
        errorContainer.innerHTML = "<strong>Corrige los siguientes errores:</strong><ul>" + 
            errores.map(e => `<li>${e}</li>`).join('') + "</ul>";
        errorContainer.style.display = 'block';
    } else {
        mostrarResultado(nombre, notaFinal);
    }
});

function mostrarResultado(nombre, nota) {
    const resultadoArea = document.getElementById('resultado');
    let categoria = "";
    let claseColor = "";

    // Lógica de clasificación
    if (nota >= 9.0) {
        categoria = "Excelente";
        claseColor = "excelente";
    } else if (nota >= 7.0) {
        categoria = "Bueno";
        claseColor = "bueno";
    } else if (nota >= 5.0) {
        categoria = "Regular";
        claseColor = "regular";
    } else {
        categoria = "Insuficiente";
        claseColor = "insuficiente";
    }

    resultadoArea.className = `resultado-area ${claseColor}`;
    resultadoArea.innerHTML = `
        <h3>Resultado de la Evaluación</h3>
        <p><strong>Colaborador:</strong> ${nombre}</p>
        <p><strong>Nota Final:</strong> ${nota.toFixed(2)}</p>
        <p><strong>Desempeño:</strong> ${categoria}</p>
    `;
    resultadoArea.style.display = 'block';
}

