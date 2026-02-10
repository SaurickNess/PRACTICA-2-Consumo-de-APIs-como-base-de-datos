// URL base del servicio indicada en la práctica
const url = 'https://jsonplaceholder.typicode.com/users';

// Función para obtener y mostrar los datos
async function obtenerUsuarios() {
    try {
        const respuesta = await fetch(url);
        
        const usuarios = await respuesta.json();
        
        // Seleccionar el contenedor del HTML
        const contenedor = document.getElementById('usuarios-container');

        // 3. Mostrar en pantalla la información requerida para cada usuario
        usuarios.forEach(usuario => {
            const infoUsuario = document.createElement('div');
            infoUsuario.innerHTML = `
                <h3>Nombre: ${usuario.name}</h3>
                <p>Email: ${usuario.email}</p>
                <p>Ciudad: ${usuario.address.city}</p>
                <hr>
            `;
            contenedor.appendChild(infoUsuario);
        });

    } catch (error) {
        console.error('Error al consumir la API:', error);
    }
}

// Ejecutar la función al cargar la página
obtenerUsuarios();