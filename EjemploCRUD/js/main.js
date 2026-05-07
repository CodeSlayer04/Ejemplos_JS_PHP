const form = document.getElementById('formEmpleado');
const tablaBody = document.getElementById('tablaBody');

// 1. Cargar datos
function cargarEmpleados() {
    fetch('employees/read.php')
        .then(res => res.json())
        .then(data => {
            let html = '';
            data.forEach(emp => {
                html += `
                    <tr>
                        <td>${emp.id}</td>
                        <td>${emp.name}</td>
                        <td>${emp.address}</td>
                        <td>$${emp.salary}</td>
                        <td>
                            <button class="btn btn-warning btn-sm" onclick='prepararEdicion(${JSON.stringify(emp)})'>Editar</button>
                            <button class="btn btn-danger btn-sm" onclick="eliminar(${emp.id})">Eliminar</button>
                        </td>
                    </tr>`;
            });
            tablaBody.innerHTML = html;
        });
}

// 2. Guardar o Actualizar
form.addEventListener('submit', function(e) {
    e.preventDefault();
    let datos = new FormData(this);
    
    // Decidimos si enviar a create o update según si hay ID
    let url = datos.get('id') ? 'employees/update.php' : 'employees/create.php';

    fetch(url, {
        method: 'POST',
        body: datos
    })
    .then(res => res.json())
    .then(res => {
        alert(res.message);
        form.reset();
        document.getElementById('emp_id').value = ''; // Limpiar ID oculto
        cargarEmpleados();
    });
});

// 3. Preparar los datos en el formulario para editar
window.prepararEdicion = function(emp) {
    document.getElementById('emp_id').value = emp.id;
    form.name.value = emp.name;
    form.address.value = emp.address;
    form.salary.value = emp.salary;
    window.scrollTo(0,0); // Sube para que vean el formulario lleno
};

// 4. Eliminar
window.eliminar = function(id) {
    if(confirm('¿Seguro que deseas eliminar este registro?')) {
        let datos = new FormData();
        datos.append('id', id);

        fetch('employees/delete.php', {
            method: 'POST',
            body: datos
        })
        .then(res => res.json())
        .then(res => {
            alert(res.message);
            cargarEmpleados();
        });
    }
};

cargarEmpleados();