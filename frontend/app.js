document.getElementById('formPedido').addEventListener('submit', async function(e) {
    e.preventDefault(); // Detiene la recarga de página por defecto( detiene posibles errores de memoria residual en el navegador)

    const mensajeDiv = document.getElementById('statusMensaje');
    
    // Agrupación estricta de datos del formulario  de la pag de contactos
    const datosFormulario = {
        nombre: document.getElementById('nombre').value,
        correo: document.getElementById('correo').value,
        telefono: document.getElementById('telefono').value,
        cantidad: parseInt(document.getElementById('cantidad').value),
        detalles: document.getElementById('detalles').value
    };

    // Cambiar estado visual a cargando( mejorar experienci U.X)
    mensajeDiv.style.display = 'block';
    mensajeDiv.style.backgroundColor = '#eae6df';
    mensajeDiv.style.color = '#264653';
    mensajeDiv.textContent = 'Enviando solicitud de cotización de forma segura...';

    try {
        // CORRECCIÓN: Unificación de la URL del fetch usando direccionamiento IP explícito
        const respuesta = await fetch('http://127.0.0.1:3000/api/pedidos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datosFormulario)
        });

        const resultado = await respuesta.json();

        if (respuesta.ok) {
            // Respuesta exitosa (Código HTTP 201, MUY VALIDO PARA LA PRUEBA Y PUESTA A  EN PRODUCCION))
            mensajeDiv.style.backgroundColor = '#d4edda';
            mensajeDiv.style.color = '#155724';
            mensajeDiv.textContent = '¡Éxito! Tu pedido ha sido guardado de forma segura en la base de datos de MongoDB.';
            document.getElementById('formPedido').reset();
        } else {
            // Error controlado por validaciones del backend
            mensajeDiv.style.backgroundColor = '#f8d7da';
            mensajeDiv.style.color = '#721c24';
            mensajeDiv.textContent = 'Error en validación: ' + resultado.error;
        }
    } catch (error) {
        // MEJORA DE DIAGNÓSTICO: Mensaje explícito al usuario en caso de desconexión del backend
        mensajeDiv.style.backgroundColor = '#f8d7da';
        mensajeDiv.style.color = '#721c24';
        mensajeDiv.textContent = '❌ Error de conexión: No se pudo establecer comunicación con el servidor. Por favor, asegúrate de que el Backend de Node.js esté encendido en el puerto 3000.';
        console.error('Fallo en la comunicación HTTP Fetch:', error);
    }
});