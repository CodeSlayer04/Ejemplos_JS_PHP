// Función para listar empleados al cargar la página
function cargarEmpleados() {
    fetch('../employees/read.php')
        .then(response => response.json())
        .then(data => {
            let html = '';
            data.forEach(emp => {
                html += `
                    <tr>
                        <td>${emp.id}</td>
                        <td>${emp.name}</td>
                        <td>${emp.salary}</td>
                        <td>
                            <button class="btn btn-danger btn-sm" onclick="eliminar(${emp.id})">Eliminar</button>
                        </td>
                    </tr>`;
            });
            document.getElementById('tablaBody').innerHTML = html;
        });
}

// Función para guardar (Enviar formulario)
document.getElementById('formEmpleado').addEventListener('submit', function(e) {
    e.preventDefault();
    
    let datos = new FormData(this);

    fetch('../employees/create.php', {
        method: 'POST',
        body: datos
    })
    .then(res => res.json())
    .then(res => {
        if(res.status === 'success') {
            alert(res.message);
            this.reset(); // Limpia el formulario
            cargarEmpleados(); // Refresca la tabla
        }
    });
});

// Cargar al iniciar
cargarEmpleados();